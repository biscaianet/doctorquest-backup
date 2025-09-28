'use client'

import { useState } from 'react'

export default function StripeTestPage() {
  const [loading, setLoading] = useState(false)

  const handleCheckout = async (productType: string) => {
    setLoading(true)

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productType,
          quantity: 1,
        }),
      })

      const { url } = await response.json()

      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Erro no checkout:', error)
      alert('Erro ao iniciar checkout')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🧪 Teste do Stripe Checkout
          </h1>
          <p className="text-lg text-gray-600">
            Teste os pagamentos localmente com cartões de teste
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Produto 1 - Curso Individual */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                📚 Curso Individual
              </h3>
              <p className="text-gray-600 mb-6">
                Acesso a um curso específico da plataforma DoctorQuest
              </p>
              <div className="text-4xl font-bold text-green-600 mb-6">
                R$ 49,90
              </div>
              <button
                onClick={() => handleCheckout('curso-individual')}
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Carregando...' : 'Comprar Agora'}
              </button>
            </div>
          </div>

          {/* Produto 2 - Assinatura Mensal */}
          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-blue-500">
            <div className="text-center">
              <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                MAIS POPULAR
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎓 Assinatura Premium
              </h3>
              <p className="text-gray-600 mb-6">
                Acesso completo a todos os cursos e funcionalidades
              </p>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                R$ 29,90
              </div>
              <div className="text-gray-500 mb-6">/mês</div>
              <button
                onClick={() => handleCheckout('assinatura-mensal')}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Carregando...' : 'Assinar Agora'}
              </button>
            </div>
          </div>
        </div>

        {/* Cartões de Teste */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            💳 Cartões de Teste do Stripe
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-green-600">✅ Pagamentos Aprovados</h3>
              <div className="space-y-2 text-sm">
                <div className="bg-gray-50 p-3 rounded">
                  <strong>Visa:</strong> 4242 4242 4242 4242
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <strong>Mastercard:</strong> 5555 5555 5555 4444
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <strong>American Express:</strong> 3782 822463 10005
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-red-600">❌ Pagamentos Recusados</h3>
              <div className="space-y-2 text-sm">
                <div className="bg-gray-50 p-3 rounded">
                  <strong>Cartão Recusado:</strong> 4000 0000 0000 0002
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <strong>Fundos Insuficientes:</strong> 4000 0000 0000 9995
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <strong>CVC Incorreto:</strong> 4000 0000 0000 0127
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📝 Instruções:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use qualquer data futura para expiração (ex: 12/25)</li>
              <li>• Use qualquer CVC de 3 dígitos (ex: 123)</li>
              <li>• Use qualquer nome no cartão</li>
              <li>• Use qualquer CEP válido</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            🔗 <strong>URL de teste:</strong> http://localhost:3000/test-stripe
          </p>
        </div>
      </div>
    </div>
  )
}