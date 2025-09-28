'use client'

import { useState, useEffect } from 'react'
import { QuizQuestion as QuizQuestionType, UserAnswer } from '@/types/course'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui'
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface QuizQuestionProps {
  question: QuizQuestionType
  questionNumber: number
  totalQuestions: number
  onAnswer: (answer: UserAnswer) => void
  timeLimit?: number
  showResult?: boolean
  userAnswer?: UserAnswer
  onNext?: () => void
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  timeLimit,
  showResult = false,
  userAnswer,
  onNext
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[]>('')
  const [startTime] = useState(Date.now())

  const handleSubmit = () => {
    const answer = selectedAnswer || ''
    const timeSpent = Math.floor((Date.now() - startTime) / 1000)
    const isCorrect = checkAnswer(answer)

    onAnswer({
      questionId: question.id,
      answer,
      isCorrect,
      timeSpent
    })
  }

  const checkAnswer = (answer: string | string[]): boolean => {
    if (question.type === 'multiple_choice' || question.type === 'true_false') {
      return answer === question.correctAnswer
    }
    if (question.type === 'text') {
      return String(answer).toLowerCase().trim() === String(question.correctAnswer).toLowerCase().trim()
    }
    return false
  }

  const renderQuestionByType = () => {
    switch (question.type) {
      case 'multiple_choice':
        return (
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedAnswer === option
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                } ${
                  showResult && userAnswer
                    ? option === question.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : option === userAnswer.answer && !userAnswer.isCorrect
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200'
                    : ''
                }`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  disabled={showResult}
                  className="mr-3"
                />
                <span className="flex-1 text-gray-900 font-medium">{option}</span>
                {showResult && option === question.correctAnswer && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
                {showResult && option === userAnswer?.answer && !userAnswer.isCorrect && (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
              </label>
            ))}
          </div>
        )

      case 'true_false':
        return (
          <div className="space-y-3">
            {['Verdadeiro', 'Falso'].map((option) => (
              <label
                key={option}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedAnswer === option
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                } ${
                  showResult && userAnswer
                    ? option === question.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : option === userAnswer.answer && !userAnswer.isCorrect
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200'
                    : ''
                }`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  disabled={showResult}
                  className="mr-3"
                />
                <span className="flex-1 text-gray-900 font-medium">{option}</span>
                {showResult && option === question.correctAnswer && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
                {showResult && option === userAnswer?.answer && !userAnswer.isCorrect && (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
              </label>
            ))}
          </div>
        )

      case 'text':
        return (
          <div className="space-y-3">
            <textarea
              value={selectedAnswer as string}
              onChange={(e) => setSelectedAnswer(e.target.value)}
              disabled={showResult}
              placeholder="Digite sua resposta..."
              className="w-full p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-900 font-medium"
              rows={4}
            />
            {showResult && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Resposta correta:</p>
                <p className="font-medium text-gray-900">{question.correctAnswer}</p>
              </div>
            )}
          </div>
        )

      case 'image_analysis':
        return (
          <div className="space-y-4">
            {question.imageUrl && (
              <div className="relative">
                <img
                  src={question.imageUrl}
                  alt="Imagem para análise"
                  className="w-full max-w-2xl mx-auto rounded-lg border"
                />
              </div>
            )}
            <div className="space-y-3">
              {question.options?.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedAnswer === option
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={selectedAnswer === option}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                    disabled={showResult}
                    className="mr-3"
                  />
                  <span className="flex-1 text-gray-900 font-medium">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )

      default:
        return <div>Tipo de pergunta não suportado</div>
    }
  }


  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Badge variant="outline">
              Pergunta {questionNumber} de {totalQuestions}
            </Badge>
            {question.difficulty && (
              <Badge className={getDifficultyColor(question.difficulty)}>
                {question.difficulty === 'easy' ? 'Fácil' :
                 question.difficulty === 'medium' ? 'Médio' : 'Difícil'}
              </Badge>
            )}
            <Badge variant="outline">
              {question.points} {question.points === 1 ? 'ponto' : 'pontos'}
            </Badge>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-black mb-4">
          {question.question}
        </h2>
      </div>

      {renderQuestionByType()}

      {showResult && userAnswer && (
        <div className="mt-6 space-y-4">
          {/* Feedback da resposta */}
          <div className={`p-4 rounded-lg border ${
            userAnswer.isCorrect
              ? 'bg-green-50 border-green-200'
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {userAnswer.isCorrect ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className={`font-medium ${
                userAnswer.isCorrect ? 'text-green-800' : 'text-red-800'
              }`}>
                {userAnswer.isCorrect ? 'Resposta Correta!' : 'Resposta Incorreta'}
              </span>
            </div>
            {!userAnswer.isCorrect && (
              <p className="text-gray-900 text-sm">
                <strong>Resposta correta:</strong> {question.correctAnswer}
              </p>
            )}
          </div>

          {/* Explicação */}
          {question.explanation && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Explicação</h4>
                  <p className="text-gray-900 text-sm">{question.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {!showResult && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="w-full sm:w-auto"
          >
            Responder
          </Button>
        </div>
      )}

      {showResult && onNext && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Button
            onClick={onNext}
            className="w-full sm:w-auto"
          >
            {questionNumber === totalQuestions ? 'Ver Resultados Finais' : 'Próxima Pergunta'}
          </Button>
        </div>
      )}

    </Card>
  )
}