'use client'

import { useSubscription } from '@/hooks/useSubscription'
import { SubscriptionExpired } from '@/components/subscription/SubscriptionExpired'
import { LoadingPage } from '@/components/ui'

export default function SubscriptionExpiredPage() {
  const { subscription, loading, refreshSubscription } = useSubscription()

  if (loading) {
    return <LoadingPage />
  }

  return (
    <SubscriptionExpired
      subscription={subscription}
      onRefresh={refreshSubscription}
    />
  )
}