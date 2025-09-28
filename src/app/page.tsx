'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import { useLanguage } from '@/hooks/useLanguage'
import { LanguageSelector } from '@/components/LanguageSelector'
import { Button, LoadingPage, Logo } from '@/components/ui'
import { ClientOnly } from '@/components/ClientOnly'
import { ArrowRight, Star, Users, BookOpen, Trophy, Brain, Stethoscope } from 'lucide-react'

// Componente para botões de navegação que dependem do estado de autenticação
function AuthAwareNavigation() {
  const { user, loading } = useAuth()
  const { t } = useLanguage()

  if (loading) {
    return (
      <div className="flex items-center space-x-4">
        <div className="w-20 h-9 bg-gray-200 animate-pulse rounded-md"></div>
        <div className="w-32 h-9 bg-gray-200 animate-pulse rounded-md"></div>
      </div>
    )
  }

  if (user) {
    return (
      <div className="flex items-center space-x-4">
        <Link href="/dashboard">
          <Button variant="outline">{t('navigation.dashboard')}</Button>
        </Link>
        <Link href="/profile">
          <Button>{t('navigation.profile')}</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-4">
      <Link href="/auth/login">
        <Button variant="outline">{t('navigation.signin')}</Button>
      </Link>
      <Link href="/assinatura">
        <Button>{t('navigation.getStarted')}</Button>
      </Link>
    </div>
  )
}

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" />
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-600 hover:text-primary-600 transition-colors">
              {t('navigation.resources')}
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-primary-600 transition-colors">
              {t('navigation.about')}
            </Link>
            <button
              onClick={() => alert(t('navigation.comingSoon'))}
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              {t('navigation.ebooks')}
            </button>
          </nav>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <div suppressHydrationWarning>
              <ClientOnly
                fallback={
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-9 bg-gray-200 animate-pulse rounded-md"></div>
                    <div className="w-32 h-9 bg-gray-200 animate-pulse rounded-md"></div>
                  </div>
                }
              >
                <AuthAwareNavigation />
              </ClientOnly>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-8">
              <Star className="w-4 h-4 mr-2" />
              {t('hero.subtitle')}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t('hero.title1')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                {' '}{t('hero.title2')}
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/assinatura">
                <Button size="lg" className="group">
                  {t('hero.cta1')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="lg">
                  {t('hero.cta2')}
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">10k+</div>
                <div className="text-gray-600">{t('stats.students')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                <div className="text-gray-600">{t('stats.questions')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
                <div className="text-gray-600">{t('stats.courses')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('features.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl">
              <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.interactive_courses.title')}</h3>
              <p className="text-gray-600">
                {t('features.interactive_courses.description')}
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-2xl">
              <div className="w-12 h-12 bg-secondary-500 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.adaptive_quizzes.title')}</h3>
              <p className="text-gray-600">
                {t('features.adaptive_quizzes.description')}
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.image_analysis.title')}</h3>
              <p className="text-gray-600">
                {t('features.image_analysis.description')}
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.gamification.title')}</h3>
              <p className="text-gray-600">
                {t('features.gamification.description')}
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.community.title')}</h3>
              <p className="text-gray-600">
                {t('features.community.description')}
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl">
              <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('features.specialists.title')}</h3>
              <p className="text-gray-600">
                {t('features.specialists.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            {t('cta.description')}
          </p>
          <Link href="/assinatura">
            <Button size="lg" variant="outline" className="bg-white text-primary-600 hover:bg-gray-100">
              {t('cta.button')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Logo size="md" className="mb-4" />
            <p className="text-gray-400 mb-8">
              {t('footer.description')}
            </p>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-white transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                {t('footer.terms')}
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                {t('footer.contact')}
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
              {t('footer.copyright')}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}