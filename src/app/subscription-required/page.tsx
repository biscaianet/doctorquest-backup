'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Logo } from '@/components/ui/logo'
import { Star, BookOpen, Brain, Trophy, Zap, ArrowRight } from 'lucide-react'

export default function SubscriptionRequiredPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard">
            <Logo size="md" />
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center p-4 py-20">
        <Card className="w-full max-w-4xl">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-6">
              <Star className="w-10 h-10 text-white" />
            </div>

            <CardTitle className="text-3xl mb-4">
              Desbloqueie Todo o Potencial do DoctorQuest
            </CardTitle>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Para acessar este conteúdo exclusivo, você precisa de uma assinatura ativa.
              Escolha seu plano e comece a transformar seus estudos hoje mesmo!
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Recursos Bloqueados */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <BookOpen className="w-6 h-6 mr-2 text-primary-500" />
                  Cursos Completos
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    Mais de 50 cursos especializados
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    Vídeo aulas em alta qualidade
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    Material complementar em PDF
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    Atualizações constantes
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Brain className="w-6 h-6 mr-2 text-secondary-500" />
                  Quiz Adaptativos
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                    Mais de 500 questões exclusivas
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                    Sistema de dificuldade adaptativa
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                    Explicações detalhadas
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                    Relatórios de desempenho
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Trophy className="w-6 h-6 mr-2 text-emerald-500" />
                  Sistema de Gamificação
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    Badges e conquistas
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    Ranking entre estudantes
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    Sequências de estudo
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    Metas personalizadas
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Zap className="w-6 h-6 mr-2 text-orange-500" />
                  Recursos Exclusivos
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Simulador de análise de imagens
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Suporte técnico prioritário
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Certificados digitais
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Acesso antecipado a novidades
                  </li>
                </ul>
              </div>
            </div>

            {/* Estatísticas */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary-600 mb-1">10k+</div>
                  <div className="text-gray-600">Estudantes Ativos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-secondary-600 mb-1">500+</div>
                  <div className="text-gray-600">Questões Disponíveis</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600 mb-1">50+</div>
                  <div className="text-gray-600">Cursos Especializados</div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center space-y-6 pt-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-gray-900">
                  Pronto para Acelerar Seus Estudos?
                </h3>
                <p className="text-gray-600">
                  Escolha o plano ideal para você e tenha acesso completo à melhor plataforma de educação médica do Brasil.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/assinatura">
                  <Button size="lg" className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                    Ver Planos e Preços
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>

                <Link href="/dashboard">
                  <Button variant="outline" size="lg">
                    Voltar ao Dashboard
                  </Button>
                </Link>
              </div>

              <div className="text-sm text-gray-500">
                <p>
                  💳 Pagamento 100% seguro via MercadoPago
                </p>
                <p className="mt-1">
                  🔒 Cancele a qualquer momento
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}