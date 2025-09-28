import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

export async function POST(request: NextRequest) {
  try {
    const { productType, quantity = 1, customerEmail, userId, planId } = await request.json()

    // Definir produtos disponíveis
    const products = {
      'curso-individual': {
        name: 'DoctorQuest - Curso Individual',
        description: 'Acesso a um curso específico da plataforma DoctorQuest',
        amount: 4990, // R$ 49,90 em centavos
        currency: 'brl',
        mode: 'payment' as const,
      },
      'assinatura-mensal': {
        name: 'DoctorQuest - Assinatura Anual',
        description: 'Acesso completo por 12 meses a todos os cursos',
        amount: 149700, // R$ 1.497,00 em centavos
        currency: 'brl',
        mode: 'payment' as const, // Pagamento único por 12 meses
      },
      'assinatura-anual': {
        name: 'DoctorQuest - Assinatura PRO (3 anos)',
        description: 'Acesso completo por 36 meses a todos os cursos',
        amount: 245700, // R$ 2.457,00 em centavos
        currency: 'brl',
        mode: 'payment' as const, // Pagamento único por 36 meses
      },
    }

    const product = products[productType as keyof typeof products]

    if (!product) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 400 }
      )
    }

    // Configurações base da sessão
    const sessionConfig: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      mode: product.mode,
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9000'}/dashboard?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9000'}/assinatura?payment=cancelled`,
      customer_email: customerEmail,
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: ['BR'],
      },
      metadata: {
        productType,
        userId: userId || 'guest',
        planId: planId || productType,
        source: 'pricing_page',
        environment: 'production',
      },
    }

    // Configurar line_items baseado no tipo de produto
    if (product.mode === 'payment') {
      // Produto único
      sessionConfig.line_items = [
        {
          price_data: {
            currency: product.currency,
            product_data: {
              name: product.name,
              description: product.description,
              images: ['https://via.placeholder.com/300x200?text=DoctorQuest'],
            },
            unit_amount: product.amount,
          },
          quantity,
        },
      ]
    } else {
      // Assinatura
      sessionConfig.line_items = [
        {
          price_data: {
            currency: product.currency,
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.amount,
          },
          quantity: 1,
        },
      ]
    }

    // Criar sessão do Stripe Checkout
    const session = await stripe.checkout.sessions.create(sessionConfig)

    return NextResponse.json({
      url: session.url,
      sessionId: session.id
    })

  } catch (error) {
    console.error('Erro ao criar sessão do Stripe:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}