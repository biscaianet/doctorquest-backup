'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Logo } from '@/components/ui/logo'
import {
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  Shield,
  ArrowLeft,
  ExternalLink
} from 'lucide-react'

function CheckoutSimulatorContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success' | 'failed' | null>(null)

  const plan = searchParams.get('plan') || ''
  const price = searchParams.get('price') || ''
  const name = searchParams.get('name') || ''

  const simulatePayment = (status: 'success' | 'failed' | 'pending') => {
    setLoading(true)
    setPaymentStatus('processing')

    // Simula tempo de processamento
    setTimeout(() => {
      setPaymentStatus(status)
      setLoading(false)

      // Redireciona após 3 segundos
      setTimeout(() => {
        const baseUrl = 'http://localhost:9000'
        switch (status) {
          case 'success':
            router.push(`${baseUrl}/checkout/success?plan=${plan}&price=${price}`)
            break
          case 'failed':
            router.push(`${baseUrl}/checkout/failure?plan=${plan}&price=${price}`)
            break
          case 'pending':
            router.push(`${baseUrl}/checkout/pending?plan=${plan}&price=${price}`)
            break
        }
      }, 3000)
    }, 2000)
  }

  if (paymentStatus === 'processing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <CardTitle>Processando Pagamento...</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              Aguarde enquanto processamos seu pagamento de forma segura.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Shield className="w-4 h-4" />
              <span>Transação 100% segura</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-green-800">Pagamento Aprovado!</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              Seu pagamento foi processado com sucesso. Redirecionando...
            </p>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (paymentStatus === 'failed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-red-800">Pagamento Rejeitado</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              Houve um problema com seu pagamento. Redirecionando...
            </p>
            <div className="w-full bg-red-200 rounded-full h-2">
              <div className="bg-red-600 h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (paymentStatus === 'pending') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
            <CardTitle className="text-yellow-800">Pagamento Pendente</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              Seu pagamento está sendo analisado. Redirecionando...
            </p>
            <div className="w-full bg-yellow-200 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Shield className="w-4 h-4" />
            <span>Ambiente de Teste</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/assinatura" className="hover:text-primary-600 flex items-center space-x-1">
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar aos preços</span>
            </Link>
          </div>

          {/* Main Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Simulador de Checkout</CardTitle>
                  <p className="text-gray-600">Teste o fluxo de pagamento MercadoPago</p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {/* Plan Details */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Detalhes do Plano</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plano:</span>
                    <span className="font-medium">{decodeURIComponent(name)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valor:</span>
                    <span className="font-medium text-green-600">R$ {price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ID:</span>
                    <span className="font-mono text-sm">{plan}</span>
                  </div>
                </div>
              </div>

              {/* Payment Simulation */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Simular Resultado do Pagamento</h3>
                <p className="text-sm text-gray-600">
                  Escolha o resultado que deseja simular para testar o fluxo completo:
                </p>

                <div className="grid gap-3">
                  <Button
                    onClick={() => simulatePayment('success')}
                    disabled={loading}
                    className="w-full justify-between bg-green-600 hover:bg-green-700"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Simular Pagamento Aprovado</span>
                    </div>
                    <ExternalLink className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={() => simulatePayment('pending')}
                    disabled={loading}
                    variant="outline"
                    className="w-full justify-between border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                  >
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5" />
                      <span>Simular Pagamento Pendente</span>
                    </div>
                    <ExternalLink className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={() => simulatePayment('failed')}
                    disabled={loading}
                    variant="outline"
                    className="w-full justify-between border-red-300 text-red-700 hover:bg-red-50"
                  >
                    <div className="flex items-center space-x-2">
                      <XCircle className="w-5 h-5" />
                      <span>Simular Pagamento Rejeitado</span>
                    </div>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-blue-900 mb-1">Modo Simulador Ativo</p>
                    <p className="text-blue-700">
                      Este é um ambiente de teste. Nenhum pagamento real será processado.
                      Para usar o MercadoPago real, configure o MERCADOPAGO_ACCESS_TOKEN no .env.local.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSimulatorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="text-center">Carregando...</div>
      </div>
    }>
      <CheckoutSimulatorContent />
    </Suspense>
  )
}