import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Payment } from 'mercadopago'
import { createClient } from '@supabase/supabase-js'

// Configuração do MercadoPago
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
  options: { timeout: 5000 }
})

const payment = new Payment(client)

// Cliente Supabase com service role
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Função para ativar assinatura
async function activateSubscription(paymentInfo: any) {
  try {
    console.log('🔄 Ativando assinatura para pagamento:', paymentInfo.id)

    // Extrair user_id e plan_id do metadata ou external_reference
    const userId = paymentInfo.metadata?.user_id
    const planId = paymentInfo.metadata?.plan_id

    if (!userId || !planId) {
      console.error('❌ Dados insuficientes no pagamento:', { userId, planId })
      return { success: false, error: 'Dados insuficientes no pagamento' }
    }

    // Calcular datas de início e fim da assinatura
    const subscriptionStartDate = new Date()
    const planDetails = {
      annual: { duration_months: 12 },
      triennial: { duration_months: 36 }
    }

    const durationMonths = planDetails[planId as keyof typeof planDetails]?.duration_months || 12
    const subscriptionEndDate = new Date()
    subscriptionEndDate.setMonth(subscriptionEndDate.getMonth() + durationMonths)

    // Atualizar assinatura no banco
    const { data: subscriptionData, error: subscriptionError } = await supabaseAdmin
      .from('user_subscriptions')
      .update({
        status: 'active',
        payment_status: 'completed',
        mercadopago_payment_id: paymentInfo.id.toString(),
        subscription_start_date: subscriptionStartDate.toISOString(),
        subscription_end_date: subscriptionEndDate.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .eq('plan_id', planId)
      .select()

    if (subscriptionError) {
      console.error('❌ Erro ao atualizar assinatura:', subscriptionError)
      return { success: false, error: subscriptionError.message }
    }

    console.log('✅ Assinatura ativada:', subscriptionData)

    // Registrar pagamento na tabela de pagamentos
    const { error: paymentError } = await supabaseAdmin
      .from('payments')
      .insert({
        user_id: userId,
        mercadopago_payment_id: paymentInfo.id.toString(),
        status: 'approved',
        amount: paymentInfo.transaction_amount,
        currency: paymentInfo.currency_id || 'BRL',
        payment_method: paymentInfo.payment_method_id,
        processed_at: new Date().toISOString(),
        webhook_data: paymentInfo,
        external_reference: paymentInfo.external_reference,
        collector_id: paymentInfo.collector_id?.toString(),
        operation_type: paymentInfo.operation_type,
        payment_type: paymentInfo.payment_type_id
      })

    if (paymentError) {
      console.error('⚠️ Erro ao registrar pagamento (não crítico):', paymentError)
    }

    // Buscar dados do usuário para envio de email
    const { data: userData, error: userError } = await supabaseAdmin
      .from('user_subscriptions')
      .select(`
        *,
        user_profiles!inner(name, user_id)
      `)
      .eq('user_id', userId)
      .eq('plan_id', planId)
      .single()

    if (userError) {
      console.error('⚠️ Erro ao buscar dados do usuário:', userError)
    } else {
      // Adicionar à fila de emails
      await queueWelcomeEmail(userData)
    }

    return { success: true, subscriptionData }

  } catch (error) {
    console.error('❌ Erro ao ativar assinatura:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Erro desconhecido' }
  }
}

// Função para adicionar email à fila
async function queueWelcomeEmail(subscriptionData: any) {
  try {
    // Buscar email do usuário
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.getUserById(
      subscriptionData.user_id
    )

    if (authError || !authUser.user) {
      console.error('❌ Erro ao buscar email do usuário:', authError)
      return
    }

    const templateData = {
      name: subscriptionData.user_profiles.name,
      email: authUser.user.email,
      temporaryPassword: subscriptionData.temporary_password,
      planId: subscriptionData.plan_id,
      planName: subscriptionData.plan_id === 'annual' ? 'Plano Anual' : 'Plano Trienal',
      subscriptionEndDate: subscriptionData.subscription_end_date,
      loginUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`
    }

    const { error: emailError } = await supabaseAdmin
      .from('email_queue')
      .insert({
        user_id: subscriptionData.user_id,
        email_type: 'subscription_activated',
        recipient_email: authUser.user.email,
        recipient_name: subscriptionData.user_profiles.name,
        subject: 'Bem-vindo ao DoctorQuest - Sua conta está ativa!',
        template_data: templateData,
        status: 'pending'
      })

    if (emailError) {
      console.error('⚠️ Erro ao adicionar email à fila:', emailError)
    } else {
      console.log('📧 Email adicionado à fila:', authUser.user.email)
    }

  } catch (error) {
    console.error('❌ Erro ao processar email:', error)
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('🔔 Webhook MercadoPago recebido')

    const body = await request.json()
    console.log('📋 Dados do webhook:', body)

    // Verificar se é uma notificação de pagamento
    if (body.type === 'payment') {
      const paymentId = body.data.id

      if (!paymentId) {
        console.error('❌ Payment ID não encontrado')
        return NextResponse.json({ error: 'Payment ID não encontrado' }, { status: 400 })
      }

      // Buscar informações do pagamento no MercadoPago
      const paymentInfo = await payment.get({ id: paymentId })

      console.log('💳 Informações do pagamento:', {
        id: paymentInfo.id,
        status: paymentInfo.status,
        external_reference: paymentInfo.external_reference,
        transaction_amount: paymentInfo.transaction_amount,
        currency_id: paymentInfo.currency_id,
        payment_method_id: paymentInfo.payment_method_id,
        metadata: paymentInfo.metadata
      })

      // Processar pagamento baseado no status
      switch (paymentInfo.status) {
        case 'approved':
          console.log('✅ Pagamento aprovado - ativando assinatura')
          const activationResult = await activateSubscription(paymentInfo)

          if (!activationResult.success) {
            console.error('❌ Falha ao ativar assinatura:', activationResult.error)
            return NextResponse.json(
              { error: 'Falha ao ativar assinatura', details: activationResult.error },
              { status: 500 }
            )
          }

          console.log('🎉 Assinatura ativada com sucesso!')
          break

        case 'pending':
          console.log('⏳ Pagamento pendente - aguardando confirmação')
          break

        case 'rejected':
          console.log('❌ Pagamento rejeitado')
          // TODO: Implementar lógica para pagamento rejeitado
          // - Notificar usuário
          // - Manter conta em pending_payment
          break

        case 'cancelled':
          console.log('🚫 Pagamento cancelado')
          // TODO: Implementar lógica para pagamento cancelado
          break

        default:
          console.log('❓ Status de pagamento desconhecido:', paymentInfo.status)
      }

      return NextResponse.json({ received: true, processed: true })
    }

    // Outros tipos de notificação
    console.log('📝 Tipo de notificação não processada:', body.type)
    return NextResponse.json({ received: true, processed: false })

  } catch (error) {
    console.error('❌ Erro no webhook MercadoPago:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}