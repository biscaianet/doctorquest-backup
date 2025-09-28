import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

// Configuração do Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const isDevelopmentWithoutSupabase = !supabaseUrl || !supabaseServiceKey || supabaseUrl === 'your_supabase_url_here'

const supabaseAdmin = !isDevelopmentWithoutSupabase ? createClient(supabaseUrl!, supabaseServiceKey!, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
}) : null

// Função para gerar senha temporária
function generateTemporaryPassword(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let password = ''

  // Garantir pelo menos: 1 maiúscula, 1 minúscula, 1 número
  const upper = chars.slice(0, 23) // A-Z sem I, L, O
  const lower = chars.slice(23, 46) // a-z sem i, l, o
  const numbers = chars.slice(46) // 2-9

  password += upper.charAt(Math.floor(Math.random() * upper.length))
  password += lower.charAt(Math.floor(Math.random() * lower.length))
  password += numbers.charAt(Math.floor(Math.random() * numbers.length))

  // Completar com mais 5 caracteres aleatórios
  for (let i = 0; i < 5; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }

  // Embaralhar a senha
  return password.split('').sort(() => Math.random() - 0.5).join('')
}

// Função para enviar email de boas-vindas
async function sendWelcomeEmail(customerEmail: string, planDetails: any, temporaryPassword: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/emails/send-welcome`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: customerEmail,
        planDetails,
        temporaryPassword,
      }),
    })

    if (!response.ok) {
      throw new Error(`Erro ao enviar email: ${response.statusText}`)
    }

    console.log('✅ Email de boas-vindas enviado para:', customerEmail)
  } catch (error) {
    console.error('❌ Erro ao enviar email de boas-vindas:', error)
  }
}

// Função para enviar WhatsApp de boas-vindas
async function sendWelcomeWhatsApp(customerPhone: string, customerName: string, planDetails: any, temporaryPassword: string) {
  try {
    const loginUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/auth/login`

    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/whatsapp/send-welcome`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone: customerPhone,
        customerName,
        planDetails,
        temporaryPassword,
        loginUrl,
      }),
    })

    if (!response.ok) {
      throw new Error(`Erro ao enviar WhatsApp: ${response.statusText}`)
    }

    console.log('✅ WhatsApp de boas-vindas enviado para:', customerPhone)
  } catch (error) {
    console.error('❌ Erro ao enviar WhatsApp de boas-vindas:', error)
  }
}

// Função para obter detalhes do plano
function getPlanDetails(planId: string, amount: number) {
  const planMapping: Record<string, any> = {
    'annual': {
      name: 'Assinatura Anual',
      duration: '12 meses',
      features: [
        'Todos os cursos e módulos',
        'Quiz interativos ilimitados',
        'Jogo de análise de imagens médicas',
        'Conquistas e gamificação',
        'Suporte técnico',
        'Atualizações de conteúdo'
      ]
    },
    'triennial': {
      name: 'Assinatura PRO (3 anos)',
      duration: '36 meses (3 anos)',
      features: [
        'Todos os cursos e módulos',
        'Quiz interativos ilimitados',
        'Jogo de análise de imagens médicas',
        'Conquistas e gamificação',
        'Suporte técnico',
        'Atualizações de conteúdo',
        'Suporte técnico prioritário',
        'Acesso antecipado a novos recursos',
        'Certificados digitais'
      ]
    },
    'assinatura-mensal': {
      name: 'Assinatura Anual',
      duration: '12 meses',
      features: [
        'Todos os cursos e módulos',
        'Quiz interativos ilimitados',
        'Jogo de análise de imagens médicas',
        'Conquistas e gamificação',
        'Suporte técnico',
        'Atualizações de conteúdo'
      ]
    },
    'assinatura-anual': {
      name: 'Assinatura PRO (3 anos)',
      duration: '36 meses (3 anos)',
      features: [
        'Todos os cursos e módulos',
        'Quiz interativos ilimitados',
        'Jogo de análise de imagens médicas',
        'Conquistas e gamificação',
        'Suporte técnico',
        'Atualizações de conteúdo',
        'Suporte técnico prioritário',
        'Acesso antecipado a novos recursos',
        'Certificados digitais'
      ]
    }
  }

  const plan = planMapping[planId] || planMapping['annual']

  return {
    ...plan,
    price: amount / 100, // Converter de centavos para reais
    validUntil: new Date(Date.now() + (planId.includes('triennial') || planId.includes('anual') ? 36 : 12) * 30 * 24 * 60 * 60 * 1000)
  }
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error) {
    console.error('❌ Webhook signature verification failed:', error)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  console.log('🔔 Webhook received:', event.type)

  try {
    // Processar eventos de pagamento bem-sucedido
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session

      console.log('💳 Pagamento confirmado:', {
        sessionId: session.id,
        customerEmail: session.customer_email,
        amount: session.amount_total,
        planId: session.metadata?.planId
      })

      if (session.customer_email && session.payment_status === 'paid') {
        // Gerar senha temporária
        const temporaryPassword = generateTemporaryPassword()

        // Obter detalhes do plano
        const planDetails = getPlanDetails(
          session.metadata?.planId || 'annual',
          session.amount_total || 0
        )

        // Em modo de desenvolvimento sem Supabase, apenas simular
        if (isDevelopmentWithoutSupabase) {
          console.log('🔧 Modo desenvolvimento: Simulando criação de usuário e envio de email')
          console.log('📧 Email seria enviado para:', session.customer_email)
          console.log('🔐 Senha temporária gerada:', temporaryPassword)
          console.log('📋 Detalhes do plano:', planDetails)

          // Simular envio de email e WhatsApp
          await sendWelcomeEmail(session.customer_email, planDetails, temporaryPassword)

          // Enviar WhatsApp de boas-vindas (simulado para teste)
          const customerName = session.customer_email.split('@')[0]
          const testPhone = '+5511999999999' // Número de teste - em produção viria dos dados do cliente
          await sendWelcomeWhatsApp(testPhone, customerName, planDetails, temporaryPassword)
        } else {
          // Criar usuário no Supabase se não existir
          try {
            const { data: authUser, error: createError } = await supabaseAdmin!.auth.admin.createUser({
              email: session.customer_email,
              password: temporaryPassword,
              email_confirm: true,
              user_metadata: {
                name: session.customer_email.split('@')[0],
                subscription_plan: planDetails.name,
                subscription_duration: planDetails.duration,
                temporary_password: true
              }
            })

            if (createError && createError.message !== 'User already registered') {
              throw createError
            }

            // Criar registro de assinatura
            const endDate = planDetails.validUntil
            const { error: subscriptionError } = await supabaseAdmin!
              .from('user_subscriptions')
              .insert({
                user_id: authUser?.user?.id || session.metadata?.userId,
                status: 'active',
                subscription_end_date: endDate.toISOString(),
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
              })

            if (subscriptionError) {
              console.error('Erro ao criar assinatura:', subscriptionError)
            }

            console.log('✅ Usuário criado/atualizado no Supabase')
          } catch (error) {
            console.error('❌ Erro ao criar usuário no Supabase:', error)
          }

          // Enviar email de boas-vindas
          await sendWelcomeEmail(session.customer_email, planDetails, temporaryPassword)

          // Enviar WhatsApp de boas-vindas
          const customerName = session.customer_email.split('@')[0]
          const customerPhone = '+5511999999999' // Fallback para teste
          await sendWelcomeWhatsApp(customerPhone, customerName, planDetails, temporaryPassword)
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('❌ Erro ao processar webhook:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}