'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { XCircle, ArrowLeft, RefreshCw, MessageCircle } from 'lucide-react'

const FailurePage = () => {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-neutral-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center shadow-xl">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4">
              <XCircle className="h-16 w-16 text-red-500" />
            </div>
            <CardTitle className="text-3xl font-bold text-red-600 mb-2">
              😔 Pagamento Não Aprovado
            </CardTitle>
            <p className="text-neutral-600 text-lg">
              Infelizmente, não conseguimos processar seu pagamento.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-3">
                ❌ O que pode ter acontecido:
              </h3>
              <div className="text-sm text-red-700 space-y-2 text-left">
                <p>• Dados do cartão incorretos ou inválidos</p>
                <p>• Limite insuficiente no cartão</p>
                <p>• Cartão bloqueado ou vencido</p>
                <p>• Problemas de conexão durante o processamento</p>
                <p>• Restrições do banco emissor</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-neutral-900">
                🛠 Como resolver:
              </h4>
              <div className="text-left bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2 text-sm text-blue-700">
                  <li>1. Verifique os dados do cartão e tente novamente</li>
                  <li>2. Confirme se há limite disponível</li>
                  <li>3. Entre em contato com seu banco se necessário</li>
                  <li>4. Tente um método de pagamento diferente</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => router.push('/assinatura')}
                className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Tentar Novamente
              </Button>

              <Button
                variant="outline"
                onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
                className="border-green-500 text-green-500 hover:bg-green-50"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Falar com Suporte
              </Button>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold text-neutral-900 mb-3">
                💡 Outras opções de pagamento:
              </h4>
              <div className="space-y-2 text-sm text-neutral-600">
                <p>• Cartão de crédito (todas as bandeiras)</p>
                <p>• Cartão de débito</p>
                <p>• PIX (aprovação instantânea)</p>
                <p>• Boleto bancário</p>
                <p>• Transferência bancária</p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <p className="text-sm text-amber-700">
                <strong>🔒 Garantia:</strong> Seus dados estão seguros.
                Nenhuma cobrança foi realizada em seu cartão.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">
                🎁 Oferta ainda válida!
              </h4>
              <p className="text-sm text-green-700">
                Sua oferta especial ainda está ativa.
                Aproveite o desconto e tente finalizar sua compra.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push('/')}
              className="w-full"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default FailurePage