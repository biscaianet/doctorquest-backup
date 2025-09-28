'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Clock, ArrowLeft, Mail, Bell } from 'lucide-react'

const PendingPage = () => {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-neutral-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center shadow-xl">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4">
              <Clock className="h-16 w-16 text-amber-500" />
            </div>
            <CardTitle className="text-3xl font-bold text-amber-600 mb-2">
              ⏳ Pagamento Pendente
            </CardTitle>
            <p className="text-neutral-600 text-lg">
              Seu pagamento está sendo processado. Aguarde a confirmação.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-amber-50 p-6 rounded-lg">
              <h3 className="font-semibold text-amber-800 mb-3">
                📋 Status do Pagamento:
              </h3>
              <div className="text-sm text-amber-700 space-y-2">
                <p>✅ Dados recebidos com sucesso</p>
                <p>⏳ Aguardando confirmação do banco/operadora</p>
                <p>📧 Você receberá um email quando aprovado</p>
                <p>🔔 Ativaremos sua assinatura automaticamente</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-neutral-900">
                ⏱ Tempo de processamento:
              </h4>
              <div className="text-left bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2 text-sm text-blue-700">
                  <li><strong>PIX:</strong> Até 2 horas</li>
                  <li><strong>Cartão de crédito:</strong> Até 24 horas</li>
                  <li><strong>Boleto bancário:</strong> 1-3 dias úteis</li>
                  <li><strong>Transferência:</strong> 1-2 dias úteis</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-3">
                📱 Acompanhe seu pagamento:
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm">Notificação por email</span>
                  </div>
                  <span className="text-xs text-green-600 font-medium">ATIVO</span>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <div className="flex items-center">
                    <Bell className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm">Notificação no app</span>
                  </div>
                  <span className="text-xs text-green-600 font-medium">ATIVO</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => router.push('/dashboard')}
                className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600"
              >
                Ir para Dashboard
              </Button>

              <Button
                variant="outline"
                onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
                className="border-green-500 text-green-500 hover:bg-green-50"
              >
                Falar com Suporte
              </Button>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold text-neutral-900 mb-3">
                🎯 Enquanto aguarda:
              </h4>
              <div className="space-y-2 text-sm text-neutral-600 text-left">
                <p>• Explore o conteúdo gratuito disponível</p>
                <p>• Baixe nosso app mobile</p>
                <p>• Entre na nossa comunidade no Discord</p>
                <p>• Leia nosso blog com dicas de estudo</p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>💡 Importante:</strong> Mantenha este número de pedido para
                acompanhamento: <span className="font-mono">#DQ{Date.now().toString().slice(-6)}</span>
              </p>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <h4 className="font-semibold text-amber-800 mb-2">
                ⚠️ Problema com o pagamento?
              </h4>
              <p className="text-sm text-amber-700">
                Se após o prazo indicado seu pagamento não foi aprovado,
                entre em contato com nosso suporte. Teremos prazer em ajudar!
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

export default PendingPage