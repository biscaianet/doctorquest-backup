'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

interface SessionData {
  id: string
  amount_total: number
  currency: string
  customer_email: string
  payment_status: string
  mode: string
  metadata: {
    productType: string
    testMode: string
  }
}

function SuccessPageContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [sessionData, setSessionData] = useState<SessionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (sessionId) {
      fetchSessionData(sessionId)
    } else {
      setError('ID da sessão não encontrado')
      setLoading(false)
    }
  }, [sessionId])

  const fetchSessionData = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/stripe/session/${sessionId}`)

      if (!response.ok) {
        throw new Error('Erro ao buscar dados da sessão')
      }

      const data = await response.json()
      setSessionData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(amount / 100)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando dados do pagamento...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Erro</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            href="/test-stripe"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Voltar aos Testes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header de Sucesso */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-green-600 mb-2">
            Pagamento Realizado com Sucesso!
          </h1>
          <p className="text-lg text-gray-600">
            Seu teste de checkout foi concluído com êxito
          </p>
        </div>

        {/* Detalhes da Transação */}
        {sessionData && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📊 Detalhes da Transação
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">ID da Sessão:</span>
                <span className="text-gray-900 font-mono text-sm">{sessionData.id}</span>
              </div>

              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">Valor Total:</span>
                <span className="text-2xl font-bold text-green-600">
                  {formatCurrency(sessionData.amount_total, sessionData.currency)}
                </span>
              </div>

              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">Email:</span>
                <span className="text-gray-900">{sessionData.customer_email}</span>
              </div>

              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">Status do Pagamento:</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  {sessionData.payment_status === 'paid' ? 'Pago' : sessionData.payment_status}
                </span>
              </div>

              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">Tipo:</span>
                <span className="text-gray-900 capitalize">
                  {sessionData.mode === 'payment' ? 'Pagamento Único' : 'Assinatura'}
                </span>
              </div>

              <div className="flex justify-between py-3 border-b">
                <span className="font-medium text-gray-600">Produto:</span>
                <span className="text-gray-900 capitalize">
                  {sessionData.metadata.productType.replace('-', ' ')}
                </span>
              </div>

              <div className="flex justify-between py-3">
                <span className="font-medium text-gray-600">Modo de Teste:</span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                  {sessionData.metadata.testMode === 'true' ? 'SIM' : 'NÃO'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Próximos Passos */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-blue-900 mb-4">🎯 Próximos Passos</h3>
          <ul className="space-y-2 text-blue-800">
            <li>✅ Pagamento processado com sucesso</li>
            <li>✅ Email de confirmação será enviado (em produção)</li>
            <li>✅ Acesso ao produto será liberado automaticamente</li>
            <li>✅ Dados salvos no banco de dados</li>
          </ul>
        </div>

        {/* Ações */}
        <div className="text-center space-x-4">
          <Link
            href="/test-stripe"
            className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Fazer Outro Teste
          </Link>
          <Link
            href="/dashboard"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Ir ao Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="text-center">Carregando...</div>
      </div>
    }>
      <SuccessPageContent />
    </Suspense>
  )
}