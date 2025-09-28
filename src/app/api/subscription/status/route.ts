import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

// Cliente Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Função para verificar se assinatura está ativa
function isSubscriptionActive(subscription: any): boolean {
  if (!subscription) return false

  const now = new Date()
  const endDate = subscription.subscription_end_date ? new Date(subscription.subscription_end_date) : null

  // Se status não é ativo, retornar false
  if (subscription.status !== 'active' && subscription.status !== 'trial') {
    return false
  }

  // Se não há data de fim (assinatura vitalícia), considerar ativo
  if (!endDate) return true

  // Verificar se ainda não expirou
  return endDate > now
}

// Função para calcular dias restantes
function calculateRemainingDays(endDate: string | null): number | null {
  if (!endDate) return null

  const now = new Date()
  const end = new Date(endDate)
  const diffTime = end.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return Math.max(0, diffDays)
}

export async function GET(request: NextRequest) {
  try {
    // Extrair usuário do token JWT ou cookie de sessão
    const authHeader = request.headers.get('authorization')
    let userId: string | null = null

    // Verificar autenticação via cookie (Supabase)
    const cookieHeader = request.headers.get('cookie')
    if (cookieHeader) {
      // Criar cliente temporário para verificar sessão
      const tempClient = createClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      })

      // Extrair token do cookie
      const cookies = Object.fromEntries(
        cookieHeader.split('; ').map(c => c.split('='))
      )

      const accessToken = cookies['sb-access-token'] || cookies['supabase-auth-token']

      if (accessToken) {
        try {
          const { data: { user }, error } = await tempClient.auth.getUser(accessToken)
          if (user && !error) {
            userId = user.id
          }
        } catch (err) {
          console.log('Erro ao verificar token:', err)
        }
      }
    }

    // Verificar via Authorization header
    if (!userId && authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7)
      try {
        const tempClient = createClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
        const { data: { user }, error } = await tempClient.auth.getUser(token)
        if (user && !error) {
          userId = user.id
        }
      } catch (err) {
        console.log('Erro ao verificar bearer token:', err)
      }
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Não autenticado' },
        { status: 401 }
      )
    }

    console.log('🔍 Verificando assinatura para usuário:', userId)

    // Buscar assinatura ativa do usuário
    const { data: subscription, error: subscriptionError } = await supabaseAdmin
      .from('user_subscriptions')
      .select(`
        id,
        status,
        plan_id,
        subscription_start_date,
        subscription_end_date,
        duration_months,
        price,
        created_at,
        updated_at
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (subscriptionError) {
      console.error('❌ Erro ao buscar assinatura:', subscriptionError)

      if (subscriptionError.code === 'PGRST116') {
        // Nenhuma assinatura encontrada
        return NextResponse.json(
          { error: 'Assinatura não encontrada' },
          { status: 404 }
        )
      }

      return NextResponse.json(
        { error: 'Erro interno do servidor' },
        { status: 500 }
      )
    }

    // Calcular propriedades derivadas
    const isActive = isSubscriptionActive(subscription)
    const isExpired = subscription.status === 'expired' || (
      subscription.subscription_end_date &&
      new Date(subscription.subscription_end_date) < new Date()
    )
    const isTrial = subscription.status === 'trial'
    const remainingDays = calculateRemainingDays(subscription.subscription_end_date)

    // Mapear nome do plano
    const planNames = {
      annual: 'Plano Anual',
      triennial: 'Plano Trienal'
    }

    const responseData = {
      id: subscription.id,
      status: subscription.status,
      plan_id: subscription.plan_id,
      plan_name: planNames[subscription.plan_id as keyof typeof planNames] || subscription.plan_id,
      subscription_start_date: subscription.subscription_start_date,
      subscription_end_date: subscription.subscription_end_date,
      days_remaining: remainingDays,
      is_active: isActive,
      is_expired: isExpired,
      is_trial: isTrial,
      duration_months: subscription.duration_months,
      price: subscription.price,
      created_at: subscription.created_at,
      updated_at: subscription.updated_at
    }

    console.log('✅ Assinatura encontrada:', {
      status: responseData.status,
      isActive,
      remainingDays,
      planId: responseData.plan_id
    })

    return NextResponse.json(responseData)

  } catch (error) {
    console.error('❌ Erro ao verificar status da assinatura:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}