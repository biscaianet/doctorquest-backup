'use client'

import { Quiz, QuizResult } from '@/types/course'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui'
import {
  Trophy,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  Eye,
  Award,
  TrendingUp,
  Calendar
} from 'lucide-react'

interface QuizResultsProps {
  result: QuizResult
  quiz: Quiz
  onRestart: () => void
  onReview: () => void
}

export function QuizResults({ result, quiz, onRestart, onReview }: QuizResultsProps) {
  const isPassed = result.score >= quiz.passingScore
  const accuracy = Math.round((result.correctAnswers / result.totalQuestions) * 100)
  const averageTimePerQuestion = Math.round(result.timeSpent / result.totalQuestions)

  const getPerformanceMessage = () => {
    if (result.score >= 90) return "Excelente! Performance excepcional!"
    if (result.score >= 80) return "Muito bom! Ótimo desempenho!"
    if (result.score >= 70) return "Bom trabalho! Continue assim!"
    if (result.score >= quiz.passingScore) return "Parabéns! Você passou!"
    return "Continue estudando e tente novamente!"
  }

  const getPerformanceColor = () => {
    if (result.score >= 90) return "text-green-700 bg-green-50 border-green-200"
    if (result.score >= 80) return "text-blue-700 bg-blue-50 border-blue-200"
    if (result.score >= 70) return "text-yellow-700 bg-yellow-50 border-yellow-200"
    if (result.score >= quiz.passingScore) return "text-green-700 bg-green-50 border-green-200"
    return "text-red-700 bg-red-50 border-red-200"
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getQuestionTypeStats = () => {
    const typeStats: Record<string, { correct: number, total: number }> = {}

    quiz.questions.forEach((question, index) => {
      const type = question.type
      if (!typeStats[type]) {
        typeStats[type] = { correct: 0, total: 0 }
      }
      typeStats[type].total++
      if (result.answers[index]?.isCorrect) {
        typeStats[type].correct++
      }
    })

    return typeStats
  }

  const typeStats = getQuestionTypeStats()

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'multiple_choice': 'Múltipla Escolha',
      'true_false': 'Verdadeiro/Falso',
      'text': 'Texto Livre',
      'image_analysis': 'Análise de Imagem',
      'ecg_analysis': 'Análise de ECG'
    }
    return labels[type] || type
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header com resultado principal */}
      <Card className="p-8 text-center">
        <div className="mb-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            isPassed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {isPassed ? (
              <Trophy className="h-10 w-10 text-green-600" />
            ) : (
              <Target className="h-10 w-10 text-red-600" />
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isPassed ? 'Parabéns!' : 'Continue Tentando!'}
          </h1>

          <div className={`inline-flex items-center px-4 py-2 rounded-full border ${getPerformanceColor()}`}>
            <span className="font-medium">{getPerformanceMessage()}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="text-center">
            <div className={`text-3xl font-bold mb-1 ${
              isPassed ? 'text-green-600' : 'text-red-600'
            }`}>
              {result.score}%
            </div>
            <p className="text-sm text-gray-600">Pontuação Final</p>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {result.correctAnswers}/{result.totalQuestions}
            </div>
            <p className="text-sm text-gray-600">Respostas Corretas</p>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {formatTime(result.timeSpent)}
            </div>
            <p className="text-sm text-gray-600">Tempo Total</p>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {averageTimePerQuestion}s
            </div>
            <p className="text-sm text-gray-600">Tempo Médio/Pergunta</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={onReview} variant="outline" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Revisar Respostas
          </Button>
          <Button onClick={onRestart} className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Tentar Novamente
          </Button>
        </div>
      </Card>

      {/* Estatísticas detalhadas */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Performance por tipo de pergunta */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-gray-900">Performance por Tipo</h3>
          </div>

          <div className="space-y-4">
            {Object.entries(typeStats).map(([type, stats]) => {
              const percentage = Math.round((stats.correct / stats.total) * 100)
              return (
                <div key={type} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      {getTypeLabel(type)}
                    </span>
                    <span className="text-sm text-gray-600">
                      {stats.correct}/{stats.total} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        percentage >= 70 ? 'bg-green-500' :
                        percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Resumo do quiz */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-gray-900">Resumo do Quiz</h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Quiz:</span>
              <span className="text-sm font-medium text-gray-900">{quiz.title}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Nota mínima:</span>
              <span className="text-sm font-medium text-gray-900">{quiz.passingScore}%</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Sua nota:</span>
              <span className={`text-sm font-medium ${
                isPassed ? 'text-green-600' : 'text-red-600'
              }`}>
                {result.score}%
              </span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Status:</span>
              <Badge className={isPassed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                {isPassed ? 'Aprovado' : 'Reprovado'}
              </Badge>
            </div>

            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Concluído em:</span>
              <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {result.completedAt.toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Lista de perguntas com resultados */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <CheckCircle className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-gray-900">Resumo das Respostas</h3>
        </div>

        <div className="space-y-3">
          {quiz.questions.map((question, index) => {
            const userAnswer = result.answers[index]
            const isCorrect = userAnswer?.isCorrect

            return (
              <div
                key={question.id}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">
                      Pergunta {index + 1}
                    </p>
                    <p className="text-sm text-gray-600 truncate max-w-md">
                      {question.question}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Badge
                    variant="outline"
                    className={isCorrect ? 'border-green-500 text-green-700' : 'border-red-500 text-red-700'}
                  >
                    {question.points} pts
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {userAnswer?.timeSpent || 0}s
                    </p>
                    <p className="text-xs text-gray-500">tempo gasto</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}