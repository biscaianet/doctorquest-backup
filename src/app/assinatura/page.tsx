'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Logo } from '@/components/ui/logo'
import { Check, Star, Clock, Shield, Users, BookOpen, Trophy, Brain, Zap } from 'lucide-react'
import Link from 'next/link'
import { RegisterModal } from '@/components/subscription/RegisterModal'
import { toast } from 'react-hot-toast'
import { useLanguage } from '@/hooks/useLanguage'
import { LanguageSelector } from '@/components/LanguageSelector'

interface PlanFeature {
  text: string
  included: boolean
}

interface Plan {
  id: 'annual' | 'triennial'
  name: string
  duration: string
  price: number
  originalPrice: number
  discount: string
  popular?: boolean
  features: PlanFeature[]
  description: string
}

// Função para obter dados dos planos com tradução
const getPlans = (t: any): Plan[] => [
  {
    id: 'annual',
    name: t('subscription.plans.annual.name'),
    duration: t('subscription.plans.annual.duration'),
    price: 1497,
    originalPrice: 2569.80,
    discount: '42% OFF',
    description: t('subscription.plans.annual.description'),
    features: [
      { text: t('subscription.plans.features.allCourses'), included: true },
      { text: t('subscription.plans.features.unlimitedQuizzes'), included: true },
      { text: t('subscription.plans.features.imageAnalysis'), included: true },
      { text: t('subscription.plans.features.achievements'), included: true },
      { text: t('subscription.plans.features.support'), included: true },
      { text: t('subscription.plans.features.updates'), included: true },
      { text: t('subscription.plans.features.prioritySupport'), included: false },
      { text: t('subscription.plans.features.earlyAccess'), included: false },
      { text: t('subscription.plans.features.digitalCertificates'), included: false },
    ]
  },
  {
    id: 'triennial',
    name: t('subscription.plans.triennial.name'),
    duration: t('subscription.plans.triennial.duration'),
    price: 2457,
    originalPrice: 5138,
    discount: '52% OFF',
    popular: true,
    description: t('subscription.plans.triennial.description'),
    features: [
      { text: t('subscription.plans.features.allCourses'), included: true },
      { text: t('subscription.plans.features.unlimitedQuizzes'), included: true },
      { text: t('subscription.plans.features.imageAnalysis'), included: true },
      { text: t('subscription.plans.features.achievements'), included: true },
      { text: t('subscription.plans.features.support'), included: true },
      { text: t('subscription.plans.features.updates'), included: true },
      { text: t('subscription.plans.features.prioritySupport'), included: true },
      { text: t('subscription.plans.features.earlyAccess'), included: true },
      { text: t('subscription.plans.features.digitalCertificates'), included: true },
    ]
  }
]

export default function PrecosPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [registerModalOpen, setRegisterModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<{
    id: 'annual' | 'triennial'
    name: string
    price: number
  } | null>(null)

  const handleSubscribe = async (planId: string) => {
    const plans = getPlans(t)
    const plan = plans.find(p => p.id === planId)
    if (!plan) return

    // Se usuário não está logado, abrir modal de registro
    if (!user) {
      setSelectedPlan({
        id: plan.id,
        name: plan.name,
        price: plan.price
      })
      setRegisterModalOpen(true)
      return
    }

    // Se usuário está logado, ir direto para o checkout
    await processPayment(planId, user.id || (user as any).user_id)
  }

  const handleRegistrationSuccess = async (userData: any) => {
    toast.success(t('subscription.toast.accountCreated'))

    // Aguardar um momento para o usuário ver a mensagem
    setTimeout(async () => {
      await processPayment(userData.planId, userData.id)
    }, 1500)
  }

  const processPayment = async (planId: string, userId: string) => {
    setLoading(planId)

    try {
      // Mapear planos para produtos Stripe
      const planMapping = {
        'annual': 'assinatura-mensal', // Usar os IDs do sistema Stripe atual
        'triennial': 'assinatura-anual'
      }

      const stripeProductType = planMapping[planId as keyof typeof planMapping] || 'assinatura-mensal'

      // Create Stripe checkout session
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productType: stripeProductType,
          quantity: 1,
          userId,
          customerEmail: user?.email || '',
          planId,
        }),
      })

      if (!response.ok) {
        throw new Error('Erro ao criar sessão de pagamento')
      }

      const { url } = await response.json()

      if (url) {
        // Redirect to Stripe checkout
        window.location.href = url
      } else {
        throw new Error('URL de checkout não recebida')
      }
    } catch (error) {
      console.error('Erro ao processar pagamento:', error)
      toast.error(t('subscription.toast.paymentError'))
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Logo size="md" />
          </Link>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <Link href="/">
              <Button variant="outline">{t('subscription.header.back')}</Button>
            </Link>
            {user ? (
              <Link href="/dashboard">
                <Button variant="outline">{t('subscription.header.dashboard')}</Button>
              </Link>
            ) : (
              <Link href="/auth/login">
                <Button variant="outline">{t('subscription.header.signin')}</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-8">
              <Star className="w-4 h-4 mr-2" />
{t('subscription.hero.badge')}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                {t('subscription.hero.title')}
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('subscription.hero.subtitle')}
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{t('subscription.benefits.courses.title')}</h3>
                <p className="text-sm text-gray-600 text-center">{t('subscription.benefits.courses.description')}</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-3">
                  <Brain className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{t('subscription.benefits.questions.title')}</h3>
                <p className="text-sm text-gray-600 text-center">{t('subscription.benefits.questions.description')}</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
                  <Trophy className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{t('subscription.benefits.gamification.title')}</h3>
                <p className="text-sm text-gray-600 text-center">{t('subscription.benefits.gamification.description')}</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{t('subscription.benefits.certificates.title')}</h3>
                <p className="text-sm text-gray-600 text-center">{t('subscription.benefits.certificates.description')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {getPlans(t).map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative ${plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        {t('subscription.plans.popular')}
                      </span>
                    </div>
                  )}

                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                        plan.popular ? 'bg-primary-100' : 'bg-secondary-100'
                      }`}>
                        <Clock className={`w-8 h-8 ${
                          plan.popular ? 'text-primary-600' : 'text-secondary-600'
                        }`} />
                      </div>
                    </div>

                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>

                    <div className="mt-6">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-sm text-gray-500 line-through">
                          R$ {plan.originalPrice.toLocaleString('pt-BR')}
                        </span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          {plan.discount}
                        </span>
                      </div>
                      <div className="text-4xl font-bold text-gray-900 mb-1">
                        R$ {plan.price.toLocaleString('pt-BR')}
                      </div>
                      <div className="text-gray-600">
                        por {plan.duration}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {plan.id === 'annual' ? (
                          <>
                            <div>{t('subscription.plans.annual.installments')}</div>
                            <div>R$ {(plan.price / 12).toLocaleString('pt-BR', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                            })}{t('subscription.plans.annual.monthly')}
                            </div>
                          </>
                        ) : (
                          <>
                            <div>{t('subscription.plans.triennial.installments')}</div>
                            <div>R$ {(plan.price / 36).toLocaleString('pt-BR', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                            })}{t('subscription.plans.triennial.monthly')}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                            feature.included
                              ? 'bg-green-100 text-green-600'
                              : 'bg-gray-100 text-gray-400'
                          }`}>
                            <Check className="w-3 h-3" />
                          </div>
                          <span className={`text-sm ${
                            feature.included ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={loading === plan.id}
                      className={`w-full ${plan.popular ? 'bg-primary-500 hover:bg-primary-600' : ''}`}
                      size="lg"
                    >
                      {loading === plan.id ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{t('subscription.plans.processing')}</span>
                        </div>
                      ) : (
                        <>
                          <Zap className="w-5 h-5 mr-2" />
                          {t('subscription.plans.subscribeButton')}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Security Badge */}
            <div className="text-center mt-12">
              <div className="inline-flex items-center px-6 py-3 rounded-lg bg-green-50 border border-green-200">
                <Shield className="w-5 h-5 text-green-600 mr-2" />
                <span className="text-green-800 font-medium">
                  {t('subscription.security.secure')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              {t('subscription.faq.title')}
            </h2>

            <div className="space-y-6">
              <div className="p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {t('subscription.faq.cancel.question')}
                </h3>
                <p className="text-gray-600">
                  {t('subscription.faq.cancel.answer')}
                </p>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {t('subscription.faq.certificates.question')}
                </h3>
                <p className="text-gray-600">
                  {t('subscription.faq.certificates.answer')}
                </p>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {t('subscription.faq.difference.question')}
                </h3>
                <p className="text-gray-600">
                  {t('subscription.faq.difference.answer')}
                </p>
              </div>
            </div>
          </div>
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

      {/* Register Modal */}
      {selectedPlan && (
        <RegisterModal
          open={registerModalOpen}
          onOpenChange={setRegisterModalOpen}
          planId={selectedPlan.id}
          planName={selectedPlan.name}
          planPrice={selectedPlan.price}
          onRegistrationSuccess={handleRegistrationSuccess}
        />
      )}
    </div>
  )
}