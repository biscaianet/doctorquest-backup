'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { AlertTriangle, Clock, RefreshCw, CreditCard } from 'lucide-react'
import { SubscriptionData } from '@/hooks/useSubscription'

interface SubscriptionExpiredProps {
  subscription: SubscriptionData | null
  onRefresh?: () => void
}

export function SubscriptionExpired({ subscription, onRefresh }: SubscriptionExpiredProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const isExpired = subscription?.is_expired || false
  const isExpiringSoon = subscription && subscription.days_remaining !== null && subscription.days_remaining <= 7 && subscription.days_remaining > 0

  if (!subscription || (!isExpired && !isExpiringSoon)) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            {isExpired ? (
              <AlertTriangle className="w-8 h-8 text-red-600" />
            ) : (
              <Clock className="w-8 h-8 text-orange-600" />
            )}
          </div>

          <CardTitle className="text-2xl mb-2">
            {isExpired ? 'Assinatura Expirada' : 'Assinatura Expirando'}
          </CardTitle>

          {isExpired ? (
            <p className="text-gray-600">
              Sua assinatura do DoctorQuest expirou em{' '}
              <span className="font-medium text-red-600">
                {formatDate(subscription.subscription_end_date)}
              </span>
            </p>
          ) : (
            <p className="text-gray-600">
              Sua assinatura expirará em{' '}
              <span className="font-medium text-orange-600">
                {subscription.days_remaining} dia{subscription.days_remaining !== 1 ? 's' : ''}
              </span>
              {' '}({formatDate(subscription.subscription_end_date)})
            </p>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Informações da Assinatura */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Detalhes da Assinatura</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Plano:</span>
                <span className="font-medium">{subscription.plan_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`font-medium capitalize ${
                  isExpired ? 'text-red-600' : 'text-orange-600'
                }`}>
                  {subscription.status === 'expired' ? 'Expirado' :
                   subscription.status === 'active' ? 'Ativo (Expirando)' :
                   subscription.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Válido até:</span>
                <span className="font-medium">{formatDate(subscription.subscription_end_date)}</span>
              </div>
            </div>
          </div>

          {/* Mensagem de Ação */}
          <div className={`p-4 rounded-lg border-l-4 ${
            isExpired
              ? 'bg-red-50 border-red-500'
              : 'bg-orange-50 border-orange-500'
          }`}>
            <h4 className={`font-semibold mb-2 ${
              isExpired ? 'text-red-800' : 'text-orange-800'
            }`}>
              {isExpired ? 'Renovação Necessária' : 'Renovação Recomendada'}
            </h4>
            <p className={`text-sm ${
              isExpired ? 'text-red-700' : 'text-orange-700'
            }`}>
              {isExpired
                ? 'Para continuar acessando todo o conteúdo do DoctorQuest, renove sua assinatura agora.'
                : 'Renove sua assinatura antes do vencimento para evitar interrupções no seu aprendizado.'
              }
            </p>
          </div>

          {/* Benefícios Perdidos/Em Risco */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">
              {isExpired ? 'Sem acesso a:' : 'Em risco de perder:'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Todos os cursos e módulos</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Quiz interativos ilimitados</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Jogo de análise de imagens</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Sistema de conquistas</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Suporte técnico</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span>Atualizações de conteúdo</span>
              </div>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/assinatura" className="flex-1">
              <Button className="w-full bg-primary-500 hover:bg-primary-600">
                <CreditCard className="w-4 h-4 mr-2" />
                Renovar Assinatura
              </Button>
            </Link>

            {onRefresh && (
              <Button
                variant="outline"
                onClick={onRefresh}
                className="flex-1 sm:flex-initial"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Verificar Status
              </Button>
            )}
          </div>

          {/* Informações de Contato */}
          <div className="text-center pt-4 border-t">
            <p className="text-sm text-gray-600">
              Precisa de ajuda?{' '}
              <a
                href="mailto:suporte@doctorquest.com.br"
                className="text-primary-600 hover:text-primary-500"
              >
                Entre em contato
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Componente menor para avisos na interface
export function SubscriptionWarningBanner({ subscription, onRefresh }: SubscriptionExpiredProps) {
  const isExpiringSoon = subscription && subscription.days_remaining !== null &&
                         subscription.days_remaining <= 7 && subscription.days_remaining > 0

  if (!isExpiringSoon) return null

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5" />
            <span className="font-medium">
              Sua assinatura expira em {subscription.days_remaining} dia{subscription.days_remaining !== 1 ? 's' : ''}!
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {onRefresh && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRefresh}
                className="text-white border-white hover:bg-white hover:text-orange-600"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Verificar
              </Button>
            )}
            <Link href="/assinatura">
              <Button
                size="sm"
                className="bg-white text-orange-600 hover:bg-gray-100"
              >
                Renovar
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}