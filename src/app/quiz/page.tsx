'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@/components/ui'
import { QuizContainer } from '@/components/quiz/QuizContainer'
import { sampleQuizzes } from '@/data/sample-quizzes'
import { QuizResult } from '@/types/course'
import { Brain, Clock, Trophy, Target, BookOpen, Users, Award } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function QuizPage() {
  const { t } = useLanguage()
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null)
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const router = useRouter()

  const selectedQuiz = sampleQuizzes.find(quiz => quiz.id === selectedQuizId)

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResults(prev => [...prev, result])
    // Aqui você pode salvar o resultado no banco de dados
    console.log('Quiz completed:', result)
  }

  const handleBackToList = () => {
    setSelectedQuizId(null)
  }

  const getDifficultyColor = (difficulty: 'easy' | 'medium' | 'hard') => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getQuizIcon = (title: string) => {
    if (title.toLowerCase().includes('ecg')) return <Brain className="h-8 w-8 text-red-600" />
    if (title.toLowerCase().includes('arritmia')) return <Brain className="h-8 w-8 text-blue-600" />
    if (title.toLowerCase().includes('isquemia')) return <Brain className="h-8 w-8 text-orange-600" />
    return <BookOpen className="h-8 w-8 text-primary" />
  }

  if (selectedQuiz) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBackToList}
            >
              {t('quiz.backToQuizzes')}
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{selectedQuiz.title}</h1>
              <p className="text-gray-600">{selectedQuiz.description}</p>
            </div>
          </div>

          <QuizContainer
            quiz={selectedQuiz}
            onComplete={handleQuizComplete}
            userId="user-123" // Em produção, pegar do contexto de autenticação
          />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('quiz.title')}</h1>
            <p className="text-gray-600">{t('quiz.subtitle')}</p>
          </div>
          <Button variant="outline">
            <Award className="h-4 w-4 mr-2" />
            {t('quiz.myResults')}
          </Button>
        </div>

        {/* Estatísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{sampleQuizzes.length}</p>
                <p className="text-sm text-gray-600">{t('quiz.stats.available')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{quizResults.length}</p>
                <p className="text-sm text-gray-600">{t('quiz.stats.completed')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Trophy className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {quizResults.length > 0
                    ? Math.round(quizResults.reduce((acc, r) => acc + r.score, 0) / quizResults.length)
                    : 0}%
                </p>
                <p className="text-sm text-gray-600">{t('quiz.stats.averageScore')}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Lista de quizzes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleQuizzes.map((quiz) => {
            const avgDifficulty = quiz.questions.reduce((acc, q) => {
              const difficultyScore = q.difficulty === 'easy' ? 1 : q.difficulty === 'medium' ? 2 : 3
              return acc + difficultyScore
            }, 0) / quiz.questions.length

            const difficulty = avgDifficulty <= 1.5 ? 'easy' : avgDifficulty <= 2.5 ? 'medium' : 'hard'
            const difficultyLabel = difficulty === 'easy' ? t('quiz.difficulty.easy') : difficulty === 'medium' ? t('quiz.difficulty.medium') : t('quiz.difficulty.hard')

            const totalPoints = quiz.questions.reduce((acc, q) => acc + q.points, 0)
            const estimatedTime = Math.ceil(quiz.questions.length * 1.5) // 1.5 min por pergunta

            return (
              <Card key={quiz.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-full h-32 bg-gradient-to-br from-primary/10 to-primary/20 rounded-lg mb-4 flex items-center justify-center">
                    {getQuizIcon(quiz.title)}
                  </div>
                  <CardTitle className="text-gray-900">{quiz.title}</CardTitle>
                  <p className="text-sm text-gray-600 line-clamp-2">{quiz.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        {quiz.questions.length} {t('quiz.details.questions')}
                      </Badge>
                      <Badge className={getDifficultyColor(difficulty)}>
                        {difficultyLabel}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>~{estimatedTime} {t('quiz.details.estimatedTime')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          <span>{quiz.passingScore}% {t('quiz.details.approval')}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Award className="h-4 w-4" />
                          <span>{totalPoints} {t('quiz.details.points')}</span>
                        </div>
                        {quiz.timeLimit && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{Math.floor(quiz.timeLimit / 60)} {t('quiz.details.timeLimit')}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button
                      className="w-full"
                      onClick={() => setSelectedQuizId(quiz.id)}
                    >
                      {t('quiz.buttons.startQuiz')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Seção de resultados recentes */}
        {quizResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">{t('quiz.recentResults.title')}</h2>
            <div className="grid gap-4">
              {quizResults.slice(-3).reverse().map((result, index) => {
                const quiz = sampleQuizzes.find(q => q.id === result.quizId)
                return (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{quiz?.title}</h3>
                        <p className="text-sm text-gray-600">
                          {result.correctAnswers}/{result.totalQuestions} {t('quiz.recentResults.correct')} • {result.score}%
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={result.score >= (quiz?.passingScore || 70) ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {result.score >= (quiz?.passingScore || 70) ? t('quiz.recentResults.passed') : t('quiz.recentResults.failed')}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">
                          {result.completedAt.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}