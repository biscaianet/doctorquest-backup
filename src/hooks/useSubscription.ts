'use client'

import { useState, useEffect } from 'react'
import { useAuthUnified } from './useAuthUnified'

export interface SubscriptionData {
  id: string
  status: 'active' | 'expired' | 'pending_payment' | 'cancelled' | 'trial'
  plan_id: 'annual' | 'triennial'
  plan_name: string
  subscription_start_date: string | null
  subscription_end_date: string | null
  days_remaining: number | null
  is_active: boolean
  is_expired: boolean
  is_trial: boolean
}

interface UseSubscriptionReturn {
  subscription: SubscriptionData | null
  loading: boolean
  error: string | null
  refreshSubscription: () => Promise<void>
  hasAccess: boolean
  isExpiringSoon: boolean // Menos de 7 dias
  remainingDays: number | null
}

export function useSubscription(): UseSubscriptionReturn {
  const { user, loading: authLoading } = useAuthUnified()
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSubscription = async () => {
    if (!user) {
      setSubscription(null)
      setLoading(false)
      return
    }

    try {
      setError(null)
      setLoading(true)

      const response = await fetch('/api/subscription/status', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      })

      if (!response.ok) {
        if (response.status === 404) {
          // Usuário não tem assinatura
          setSubscription(null)
          return
        }
        throw new Error('Erro ao buscar dados da assinatura')
      }

      const data = await response.json()
      setSubscription(data)

    } catch (err) {
      console.error('Erro ao buscar assinatura:', err)
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }

  const refreshSubscription = async () => {
    await fetchSubscription()
  }

  // Buscar assinatura quando usuário carrega ou muda
  useEffect(() => {
    if (!authLoading) {
      fetchSubscription()
    }
  }, [user, authLoading])

  // Calcular propriedades derivadas
  const hasAccess = subscription?.is_active || false
  const isExpiringSoon = subscription && subscription.days_remaining !== null && subscription.days_remaining <= 7 && subscription.days_remaining > 0
  const remainingDays = subscription?.days_remaining || null

  return {
    subscription,
    loading: loading || authLoading,
    error,
    refreshSubscription,
    hasAccess,
    isExpiringSoon: !!isExpiringSoon,
    remainingDays,
  }
}