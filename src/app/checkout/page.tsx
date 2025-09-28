'use client'

import React, { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { LoadingSpinner } from '@/components/ui/Loading'

const CheckoutContent = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [preferenceId, setPreferenceId] = useState<string | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)

  const planId = searchParams.get('plan')

  // Dados dos planos
  const planDetails = {
    annual: {
      name: 'Plano Anual',
      price: 497,
      description: 'Acesso completo por 1 ano'
    },
    triennial: {
      name: 'Plano 3 Anos',
      price: 997,
      description: 'Acesso completo por 3 anos'
    }
  }

  const currentPlan = planId ? planDetails[planId as keyof typeof planDetails] : null

  useEffect(() => {
    if (!planId || !currentPlan) {
      router.push('/assinatura')
      return
    }

    // Criar preferência no MercadoPago
    createPreference()
  }, [planId])

  const createPreference = async () => {
    try {
      console.log('🚀 Criando preferência para plano:', planId)

      const response = await fetch('/api/mercadopago/create-preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          planId,
          planName: currentPlan?.name || '',
          price: currentPlan?.price || 0,
          userEmail: 'user@example.com'
        })
      })

      console.log('📡 Resposta da API:', response.status, response.statusText)

      if (!response.ok) {
        const errorData = await response.json()
        console.error('❌ Erro da API:', errorData)
        throw new Error(errorData.error || 'Erro ao criar preferência')
      }

      const data = await response.json()
      console.log('✅ Preferência criada:', data)
      setPreferenceId(data.preferenceId)
      setCheckoutUrl(data.initPoint || data.sandboxInitPoint)
      setLoading(false)
    } catch (error) {
      console.error('❌ Erro completo:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      setError(`Erro ao inicializar pagamento: ${errorMessage}`)
      setLoading(false)
    }
  }

  const handleProceedToPayment = () => {
    if (checkoutUrl) {
      console.log('🔗 Redirecionando para MercadoPago:', checkoutUrl)
      window.location.href = checkoutUrl
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-neutral-600">Preparando checkout...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader>
            <CardTitle className="text-red-600">Erro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-600 mb-4">{error}</p>
            <button
              onClick={() => router.push('/assinatura')}
              className="w-full bg-primary-500 text-white py-2 px-4 rounded-lg hover:bg-primary-600"
            >
              Voltar aos Planos
            </button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Resumo do Pedido */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-neutral-900">
                        {currentPlan?.name || 'Plano'}
                      </h3>
                      <p className="text-sm text-neutral-600">
                        {currentPlan?.description || 'Descrição do plano'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">
                        R$ {currentPlan?.price || 0}
                      </p>
                    </div>
                  </div>

                  <hr className="border-neutral-200" />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>R$ {currentPlan?.price || 0}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Desconto:</span>
                      <span className="text-green-600">
                        {planId === 'annual' ? '-50%' : '-67%'}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total:</span>
                      <span>R$ {currentPlan?.price || 0}</span>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg mt-4">
                    <h4 className="font-semibold text-green-800 mb-2">
                      ✅ O que está incluso:
                    </h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Acesso a todos os cursos</li>
                      <li>• Quiz interativos ilimitados</li>
                      <li>• Jogo de análise de imagens</li>
                      <li>• Sistema de conquistas</li>
                      <li>• Certificados de conclusão</li>
                      <li>• Suporte via chat</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700">
                      🔒 <strong>Garantia de 30 dias:</strong> Se não ficar satisfeito,
                      devolvemos 100% do valor investido.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Checkout */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Finalizar Pagamento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">
                      ✅ Preferência criada com sucesso!
                    </h4>
                    <p className="text-sm text-green-700">
                      ID: {preferenceId}
                    </p>
                  </div>

                  <div className="text-center py-8">
                    <button
                      onClick={handleProceedToPayment}
                      className="w-full bg-primary-500 text-white py-4 px-6 rounded-lg hover:bg-primary-600 text-lg font-semibold transition-colors"
                      disabled={!checkoutUrl}
                    >
                      🛒 Pagar com MercadoPago
                    </button>
                  </div>

                  <div className="text-xs text-neutral-500 text-center space-y-1">
                    <p>🔒 Pagamento 100% seguro via MercadoPago</p>
                    <p>SSL - Seus dados estão protegidos</p>
                    <p>Aceita cartão, PIX, boleto e mais</p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-sm text-yellow-700">
                      💡 <strong>Dica:</strong> Você será redirecionado para o site seguro do MercadoPago
                      para concluir o pagamento.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

const CheckoutPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}

export default CheckoutPage