'use client'

import { useState, useEffect } from 'react'
import { Quiz, QuizResult, UserAnswer } from '@/types/course'
import { QuizQuestion } from './QuizQuestion'
import { QuizResults } from './QuizResults'
import { QuizProgress } from './QuizProgress'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui'
import { Clock, Award, BookOpen, Target } from 'lucide-react'

interface QuizContainerProps {
  quiz: Quiz
  onComplete: (result: QuizResult) => void
  userId: string
}

export function QuizContainer({ quiz, onComplete, userId }: QuizContainerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([])
  const [quizStartTime] = useState(Date.now())
  const [isStarted, setIsStarted] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState<UserAnswer | null>(null)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100

  const handleAnswer = (answer: UserAnswer) => {
    setCurrentAnswer(answer)
    setShowFeedback(true)
  }

  const handleNextQuestion = () => {
    if (currentAnswer) {
      const newAnswers = [...userAnswers, currentAnswer]
      setUserAnswers(newAnswers)

      if (currentQuestionIndex < quiz.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1)
        setShowFeedback(false)
        setCurrentAnswer(null)
      } else {
        completeQuiz(newAnswers)
      }
    }
  }

  const completeQuiz = (answers: UserAnswer[]) => {
    const correctAnswers = answers.filter(answer => answer.isCorrect).length
    const score = Math.round((correctAnswers / quiz.questions.length) * 100)
    const totalTimeSpent = Math.floor((Date.now() - quizStartTime) / 1000)

    const result: QuizResult = {
      quizId: quiz.id,
      userId,
      score,
      totalQuestions: quiz.questions.length,
      correctAnswers,
      answers,
      completedAt: new Date(),
      timeSpent: totalTimeSpent
    }

    setQuizResult(result)
    setIsCompleted(true)
    onComplete(result)
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0)
    setUserAnswers([])
    setIsCompleted(false)
    setQuizResult(null)
    setIsStarted(false)
  }

  const reviewQuiz = () => {
    setCurrentQuestionIndex(0)
    setIsCompleted(false)
  }

  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{quiz.title}</h1>
            {quiz.description && (
              <p className="text-gray-600 mb-6">{quiz.description}</p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">{quiz.questions.length}</p>
              <p className="text-xs text-gray-600">Perguntas</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">{quiz.passingScore}%</p>
              <p className="text-xs text-gray-600">Para Passar</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">
                {quiz.questions.reduce((sum, q) => sum + q.points, 0)}
              </p>
              <p className="text-xs text-gray-600">Pontos</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-left">
              <h3 className="font-medium text-gray-900 mb-2">Instruções:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Leia cada pergunta com atenção</li>
                <li>• Você pode revisar suas respostas no final</li>
                <li>• É necessário {quiz.passingScore}% para ser aprovado</li>
                <li>• Não há limite de tempo - responda com calma</li>
              </ul>
            </div>

            <Button
              onClick={() => setIsStarted(true)}
              size="lg"
              className="w-full"
            >
              Iniciar Quiz
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (isCompleted && quizResult) {
    return (
      <QuizResults
        result={quizResult}
        quiz={quiz}
        onRestart={restartQuiz}
        onReview={reviewQuiz}
      />
    )
  }

  if (currentQuestionIndex >= quiz.questions.length) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Revisão das Respostas
          </h2>
          <div className="space-y-6">
            {quiz.questions.map((question, index) => (
              <QuizQuestion
                key={question.id}
                question={question}
                questionNumber={index + 1}
                totalQuestions={quiz.questions.length}
                onAnswer={() => {}}
                showResult={true}
                userAnswer={userAnswers[index]}
              />
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200">
            <Button onClick={() => setIsCompleted(true)} size="lg" className="w-full">
              Ver Resultados Finais
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <QuizProgress
        current={currentQuestionIndex + 1}
        total={quiz.questions.length}
        progress={progress}
        quizTitle={quiz.title}
      />

      <QuizQuestion
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={quiz.questions.length}
        onAnswer={handleAnswer}
        showResult={showFeedback}
        userAnswer={currentAnswer ?? undefined}
        onNext={showFeedback ? handleNextQuestion : undefined}
      />
    </div>
  )
}