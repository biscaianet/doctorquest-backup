'use client'

export const dynamic = 'force-dynamic'

import React, { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/logo'
import { Mail } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { LanguageSelector } from '@/components/LanguageSelector'

function VerifyEmailContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4 relative">
      {/* Language Selector */}
      <div className="absolute top-6 right-6">
        <LanguageSelector />
      </div>

      <Card className="w-full max-w-md p-8 text-center">
        <div className="flex justify-center mb-6">
          <Logo href="/" size="lg" />
        </div>

        <div className="mb-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-black mb-2">
            {t('auth.verifyEmail.title')}
          </h1>
          <p className="text-gray-600 mb-4">
            {t('auth.verifyEmail.confirmationSent')}
          </p>
          {email && (
            <p className="text-black font-medium mb-4">
              {email}
            </p>
          )}
          <p className="text-gray-600 text-sm">
            {t('auth.verifyEmail.instructions')}
          </p>
        </div>

        <div className="space-y-4">
          <div className="text-sm text-gray-600">
            {t('auth.verifyEmail.didNotReceive')}
          </div>

          <Button variant="outline" className="w-full">
            {t('auth.verifyEmail.resendButton')}
          </Button>

          <div className="pt-4 border-t border-gray-200">
            <Link href="/auth/login">
              <Button variant="ghost" className="w-full">
                {t('auth.verifyEmail.backToLogin')}
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
        <div className="text-center">Carregando...</div>
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  )
}