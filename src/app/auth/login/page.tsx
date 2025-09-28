'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import { isValidEmail } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Logo } from '@/components/ui/logo'
import { toast } from 'react-hot-toast'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { LanguageSelector } from '@/components/LanguageSelector'

export default function LoginPage() {
  const router = useRouter()
  const { user, signIn, signInWithGoogle, loading, authMode, isTestMode } = useAuth()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  // Redirect authenticated users
  React.useEffect(() => {
    if (user && !loading) {
      console.log('User detected in login page, redirecting to dashboard...')
      router.push('/dashboard')
    }
  }, [user, loading, router])

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}

    if (!email) {
      newErrors.email = t('auth.login.errors.emailRequired')
    } else if (!isValidEmail(email)) {
      newErrors.email = t('auth.login.errors.emailInvalid')
    }

    if (!password) {
      newErrors.password = t('auth.login.errors.passwordRequired')
    } else if (password.length < 6) {
      newErrors.password = t('auth.login.errors.passwordTooShort')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const result = await signIn(email, password)

    if (result.success) {
      console.log('Login successful, redirecting to dashboard...')
      // Force immediate redirect to dashboard after successful login
      setTimeout(() => {
        router.push('/dashboard')
      }, 100)
    }
  }

  const handleGoogleLogin = async () => {
    const result = await signInWithGoogle()
    if (!result.success && result.error) {
      console.error('Google login failed:', result.error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4 relative">
      {/* Language Selector */}
      <div className="absolute top-6 right-6">
        <LanguageSelector />
      </div>

      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo href="/" size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-black mb-2">
            {t('auth.login.title')}
          </h1>
          <p className="text-black mb-4">
            {t('auth.login.subtitle')}
          </p>
          {authMode === 'supabase' && (
            <div className="bg-green-50 p-4 rounded-lg text-sm">
              <p className="font-semibold text-green-800 mb-2">{t('auth.login.supabaseAuth')}</p>
              <p className="text-green-700">{t('auth.login.supabaseDescription')}</p>
            </div>
          )}
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
              {t('auth.login.emailLabel')}
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('auth.login.emailPlaceholder')}
              className={errors.email ? 'border-red-500' : ''}
              disabled={loading}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
              {t('auth.login.passwordLabel')}
            </label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('auth.login.passwordPlaceholder')}
                className={errors.password ? 'border-red-500' : ''}
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                disabled={loading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                disabled={loading}
              />
              <span className="ml-2 text-sm text-neutral-600">{t('auth.login.rememberMe')}</span>
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-sm text-primary-600 hover:text-primary-500"
            >
              {t('auth.login.forgotPassword')}
            </Link>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                {t('auth.login.signingIn')}
              </>
            ) : (
              t('auth.login.signInButton')
            )}
          </Button>

        </form>

        <p className="text-center text-sm text-neutral-600 mt-6">
          {t('auth.login.noAccount')}{' '}
          <Link href="/assinatura" className="text-primary-600 hover:text-primary-500 font-medium">
            {t('auth.login.signUpLink')}
          </Link>
        </p>
      </Card>
    </div>
  )
}