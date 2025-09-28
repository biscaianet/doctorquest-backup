import { useState } from 'react'
import { Lesson, QuizResult } from '@/types/course'
import { Play, FileText, Download, HelpCircle, Clock, ArrowLeft } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { QuizContainer } from '@/components/quiz/QuizContainer'

interface LessonContentProps {
  lesson: Lesson
}

export function LessonContent({ lesson }: LessonContentProps) {
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResults(prev => [...prev, result])
    console.log('Quiz completed:', result)
  }

  const handleBackToLesson = () => {
    setShowQuiz(false)
  }
  const renderVideoContent = () => (
    <div className="space-y-6">
      {/* Video Player Area */}
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center">
        <div className="text-center">
          <Play className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">Área reservada para vídeo-aula</p>
          <p className="text-sm text-gray-500 mt-1">
            Aqui será integrado o player de vídeo (YouTube, Vimeo ou local)
          </p>
        </div>
      </div>

      {/* Description */}
      {lesson.content?.description && (
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">
            {lesson.content.description}
          </p>
        </div>
      )}
    </div>
  )

  const renderMaterialContent = () => (
    <div className="space-y-6">
      {/* Description */}
      {lesson.content?.description && (
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            {lesson.content.description}
          </p>
        </div>
      )}

      {/* Materials */}
      {lesson.content?.materials && lesson.content.materials.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Materiais para Download
          </h3>

          <div className="grid gap-4">
            {lesson.content.materials.map((material) => (
              <Card key={material.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {material.title}
                    </h4>
                    {material.description && (
                      <p className="text-sm text-gray-600 mb-2">
                        {material.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="uppercase font-medium">
                        {material.fileType}
                      </span>
                      <span>
                        {(material.fileSize / 1024 / 1024).toFixed(1)} MB
                      </span>
                    </div>
                  </div>

                  <Button className="ml-4">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  const renderQuizContent = () => (
    <div className="space-y-6">
      {/* Quiz Header */}
      <div className="text-center bg-gradient-to-br from-[#6C4FE6]/10 to-[#1FB98A]/10 rounded-xl p-8 border border-[#6C4FE6]/20">
        <HelpCircle className="h-12 w-12 text-[#6C4FE6] mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Questionário de Avaliação
        </h3>
        {lesson.content?.quiz?.description && (
          <p className="text-gray-600 mb-4">
            {lesson.content.quiz.description}
          </p>
        )}

        <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
          {lesson.content?.quiz?.questions && (
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              <span>{lesson.content.quiz.questions.length} questões</span>
            </div>
          )}
          {lesson.content?.quiz?.timeLimit && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{lesson.content.quiz.timeLimit} min</span>
            </div>
          )}
          {lesson.content?.quiz?.passingScore && (
            <div className="flex items-center gap-2">
              <span>Nota mínima: {lesson.content.quiz.passingScore}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Quiz Actions */}
      <div className="text-center">
        <Button
          size="lg"
          className="bg-[#6C4FE6] hover:bg-[#6C4FE6]/90"
          onClick={() => setShowQuiz(true)}
          disabled={!lesson.content?.quiz}
        >
          Iniciar Questionário
        </Button>
        <p className="text-sm text-gray-500 mt-2">
          Teste seus conhecimentos sobre este módulo
        </p>
      </div>
    </div>
  )

  // If showing quiz, render QuizContainer
  if (showQuiz && lesson.content?.quiz) {
    return (
      <div className="space-y-6">
        {/* Back to lesson button */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={handleBackToLesson}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao Módulo
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
            <p className="text-gray-600">{lesson.content.quiz.description}</p>
          </div>
        </div>

        <QuizContainer
          quiz={lesson.content.quiz}
          onComplete={handleQuizComplete}
          userId="user-123" // Em produção, pegar do contexto de autenticação
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Lesson Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {lesson.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          {lesson.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Duração: {lesson.duration}</span>
            </div>
          )}
          <span>Última atualização: {new Date().toLocaleDateString('pt-BR')}</span>
        </div>
      </div>

      {/* Content based on lesson type */}
      {lesson.type === 'video' && renderVideoContent()}
      {lesson.type === 'material' && renderMaterialContent()}
      {lesson.type === 'quiz' && renderQuizContent()}
    </div>
  )
}