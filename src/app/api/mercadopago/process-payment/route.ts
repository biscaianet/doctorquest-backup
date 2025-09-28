import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Payment } from 'mercadopago'

// Configuração do MercadoPago
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
  options: { timeout: 5000 }
})

const payment = new Payment(client)

export async function POST(request: NextRequest) {
  try {
    console.log('💳 Iniciando processamento de pagamento...')

    const body = await request.json()
    console.log('📋 Dados recebidos:', JSON.stringify(body, null, 2))

    // Verificar token de acesso
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN
    if (!accessToken) {
      console.error('❌ Token de acesso MercadoPago não configurado')
      return NextResponse.json(
        { error: 'Configuração do MercadoPago incompleta' },
        { status: 500 }
      )
    }

    // Criar dados do pagamento
    const paymentData = {
      transaction_amount: Number(body.transaction_amount),
      token: body.token,
      description: body.description || 'DoctorQuest - Plano',
      installments: Number(body.installments) || 1,
      payment_method_id: body.payment_method_id,
      issuer_id: body.issuer_id,
      payer: {
        email: body.payer?.email || 'user@example.com',
        identification: body.payer?.identification ? {
          type: body.payer.identification.type,
          number: body.payer.identification.number,
        } : undefined,
      },
      metadata: body.metadata || {},
      external_reference: `payment-${Date.now()}`,
      notification_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/mercadopago/webhook`
    }

    console.log('📦 Dados do pagamento:', JSON.stringify(paymentData, null, 2))

    const response = await payment.create({ body: paymentData })
    console.log('✅ Pagamento criado:', {
      id: response.id,
      status: response.status,
      status_detail: response.status_detail
    })

    return NextResponse.json({
      status: response.status,
      status_detail: response.status_detail,
      id: response.id,
      detail: response.status_detail,
    })

  } catch (error) {
    console.error('❌ Erro ao processar pagamento:', error)

    // Tratamento de erro mais detalhado
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
    const errorDetails = error instanceof Error && 'cause' in error ? error.cause : null

    console.error('❌ Detalhes do erro:', errorDetails)

    return NextResponse.json(
      {
        error: 'Erro ao processar pagamento',
        message: errorMessage,
        details: errorDetails
      },
      { status: 500 }
    )
  }
}