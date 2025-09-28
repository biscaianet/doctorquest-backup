import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Preference } from 'mercadopago'

// Configuração do MercadoPago
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
  options: { timeout: 5000 }
})

const preference = new Preference(client)

export async function POST(request: NextRequest) {
  try {
    console.log('🔧 Iniciando criação de preferência MercadoPago...')

    const body = await request.json()
    console.log('📋 Dados recebidos:', body)

    const { planId, userId } = body

    if (!planId || !userId) {
      console.error('❌ Dados obrigatórios faltando:', { planId, userId })
      return NextResponse.json(
        { error: 'Dados obrigatórios não fornecidos' },
        { status: 400 }
      )
    }

    // Define plan details based on planId
    const plans = {
      annual: {
        name: 'Plano Anual',
        price: 297,
        duration: '12 meses'
      },
      triennial: {
        name: 'Plano Trienal',
        price: 597,
        duration: '36 meses (3 anos)'
      }
    }

    const plan = plans[planId as keyof typeof plans]
    if (!plan) {
      console.error('❌ Plano inválido:', planId)
      return NextResponse.json(
        { error: 'Plano inválido' },
        { status: 400 }
      )
    }

    // Verificar token de acesso
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN
    if (!accessToken || accessToken === 'TEST-your_mercadopago_access_token_here') {
      console.log('⚠️  Modo Simulador - Access Token não configurado')

      // Modo Simulador - Retorna um mock para testing
      const mockResponse = {
        preferenceId: `mock-pref-${planId}-${Date.now()}`,
        init_point: `https://checkout-simulator.doctorquest.com/?plan=${planId}&price=${plan.price}&name=${encodeURIComponent(plan.name)}`,
        sandbox_init_point: `https://sandbox.mercadopago.com.br/checkout/v1/redirect?pref_id=mock-${planId}`
      }

      console.log('🎭 Retornando resposta simulada:', mockResponse)
      return NextResponse.json(mockResponse)
    }

    console.log('🔑 Token de acesso configurado:', accessToken.substring(0, 10) + '...')

    const preferenceData = {
      // Purpose: 'wallet_purchase' permite apenas pagamentos logados na carteira MP
      // Omitir essa propriedade permite pagamentos como convidado também
      purpose: 'wallet_purchase',
      items: [
        {
          id: `plan-${planId}`,
          title: `DoctorQuest - ${plan.name}`,
          description: `Acesso completo à plataforma DoctorQuest - ${plan.name} (${plan.duration})`,
          quantity: 1,
          currency_id: 'BRL',
          unit_price: Number(plan.price)
        }
      ],
      payer: {
        email: 'usuario@doctorquest.com'
      },
      back_urls: {
        success: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/success`,
        failure: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/failure`,
        pending: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/pending`
      },
      notification_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/mercadopago/webhook`,
      external_reference: `${planId}-${Date.now()}`,
      expires: false,
      // Configurações adicionais para Checkout Bricks
      payment_methods: {
        excluded_payment_methods: [],
        excluded_payment_types: [],
        installments: 12
      },
      metadata: {
        plan_id: planId,
        user_id: userId,
        integration: 'DQ MTG PRO'
      }
    }

    console.log('📦 Dados da preferência:', JSON.stringify(preferenceData, null, 2))

    const response = await preference.create({ body: preferenceData })
    console.log('✅ Preferência criada com sucesso:', response.id)

    return NextResponse.json({
      preferenceId: response.id,
      init_point: response.init_point,
      sandbox_init_point: response.sandbox_init_point
    })

  } catch (error) {
    console.error('❌ Erro ao criar preferência MercadoPago:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor', details: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    )
  }
}