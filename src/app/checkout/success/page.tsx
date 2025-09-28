'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CheckCircle, ArrowRight, Download, Play } from 'lucide-react'

const SuccessPage = () => {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-primary-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center shadow-xl">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-3xl font-bold text-green-600 mb-2">
              🎉 Pagamento Aprovado!
            </CardTitle>
            <p className="text-neutral-600 text-lg">
              Parabéns! Sua assinatura foi ativada com sucesso.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-3">
                ✅ Sua assinatura está ativa!
              </h3>
              <div className="text-sm text-green-700 space-y-2">
                <p>• Acesso liberado a todos os cursos</p>
                <p>• Quiz interativos disponíveis</p>
                <p>• Jogo de análise de imagens médicas</p>
                <p>• Sistema de conquistas ativado</p>
                <p>• Certificados disponíveis para download</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-neutral-900">
                📧 Próximos passos:
              </h4>
              <div className="text-left bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2 text-sm text-blue-700">
                  <li>1. Você receberá um email de confirmação em breve</li>
                  <li>2. Acesse seu dashboard para começar os estudos</li>
                  <li>3. Baixe nosso app mobile para estudar offline</li>
                  <li>4. Participe da nossa comunidade no Discord</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => router.push('/dashboard')}
                className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600"
              >
                <Play className="h-4 w-4 mr-2" />
                Começar Estudos
              </Button>

              <Button
                variant="outline"
                onClick={() => router.push('/profile')}
                className="border-primary-500 text-primary-500 hover:bg-primary-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Baixar Recibo
              </Button>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold text-neutral-900 mb-3">
                🎁 Bônus Especiais:
              </h4>
              <div className="space-y-2 text-sm text-neutral-600">
                <p>• E-book: &quot;Guia Completo de Anatomia&quot; (PDF)</p>
                <p>• Acesso à comunidade VIP no Discord</p>
                <p>• Webinars exclusivos mensais</p>
                <p>• Suporte prioritário via chat</p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <p className="text-sm text-amber-700">
                <strong>💡 Dica:</strong> Marque nossa página nos favoritos e
                configure notificações para não perder nenhuma atualização!
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => router.push('/')}
              className="w-full"
            >
              <ArrowRight className="h-4 w-4 mr-2" />
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default SuccessPage