'use client'

import { useState, useRef, useEffect } from 'react'
import { MedicalImage, ImageAnnotation, GameSession, Hint } from '@/types/game'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui'
import {
  Eye,
  Target,
  Clock,
  Lightbulb,
  CheckCircle,
  XCircle,
  Zap,
  Trophy,
  Search,
  RotateCcw,
  Info
} from 'lucide-react'

interface ImageAnalysisGameProps {
  medicalImage: MedicalImage
  onComplete: (session: GameSession) => void
  userId: string
}

export function ImageAnalysisGame({ medicalImage, onComplete, userId }: ImageAnalysisGameProps) {
  const [foundAnnotations, setFoundAnnotations] = useState<string[]>([])
  const [gameStartTime] = useState(Date.now())
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [showHints, setShowHints] = useState(false)
  const [selectedAnnotation, setSelectedAnnotation] = useState<ImageAnnotation | null>(null)
  const [isGameCompleted, setIsGameCompleted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })

  const imageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - gameStartTime) / 1000))
    }, 1000)

    return () => clearInterval(timer)
  }, [gameStartTime])

  const handleImageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    const clickedAnnotation = medicalImage.annotations.find(annotation => {
      return (
        x >= annotation.x &&
        x <= annotation.x + annotation.width &&
        y >= annotation.y &&
        y <= annotation.y + annotation.height
      )
    })

    if (clickedAnnotation && !foundAnnotations.includes(clickedAnnotation.id)) {
      setFoundAnnotations(prev => [...prev, clickedAnnotation.id])
      setSelectedAnnotation(clickedAnnotation)

      if (foundAnnotations.length + 1 === medicalImage.annotations.length) {
        completeGame()
      }
    }
  }

  const completeGame = () => {
    const endTime = Date.now()
    const timeSpent = Math.floor((endTime - gameStartTime) / 1000)
    const score = calculateScore()

    const session: GameSession = {
      id: `session-${Date.now()}`,
      userId,
      imageId: medicalImage.id,
      startTime: new Date(gameStartTime),
      endTime: new Date(endTime),
      score,
      foundAnnotations,
      totalAnnotations: medicalImage.annotations.length,
      timeSpent,
      hintsUsed,
      difficulty: medicalImage.difficulty
    }

    setIsGameCompleted(true)
    setShowResults(true)
    onComplete(session)
  }

  const calculateScore = () => {
    const baseScore = (foundAnnotations.length / medicalImage.annotations.length) * 100
    const timeBonus = Math.max(0, 100 - timeElapsed) * 0.1
    const hintPenalty = hintsUsed * 5

    return Math.max(0, Math.round(baseScore + timeBonus - hintPenalty))
  }

  const useHint = () => {
    setHintsUsed(prev => prev + 1)
    setShowHints(true)

    setTimeout(() => {
      setShowHints(false)
    }, 5000)
  }

  const resetGame = () => {
    setFoundAnnotations([])
    setHintsUsed(0)
    setSelectedAnnotation(null)
    setIsGameCompleted(false)
    setShowResults(false)
    setShowHints(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ecg': return '📈'
      case 'xray': return '🦴'
      case 'ct': return '🧠'
      case 'mri': return '🔍'
      case 'pathology': return '🔬'
      case 'dermatology': return '👥'
      default: return '🏥'
    }
  }

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              foundAnnotations.length === medicalImage.annotations.length ? 'bg-green-100' : 'bg-yellow-100'
            }`}>
              {foundAnnotations.length === medicalImage.annotations.length ? (
                <Trophy className="h-10 w-10 text-green-600" />
              ) : (
                <Target className="h-10 w-10 text-yellow-600" />
              )}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {foundAnnotations.length === medicalImage.annotations.length ? 'Excelente!' : 'Bom trabalho!'}
            </h1>

            <p className="text-gray-600">
              Você encontrou {foundAnnotations.length} de {medicalImage.annotations.length} achados
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {calculateScore()}
              </div>
              <p className="text-sm text-gray-600">Pontuação</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {foundAnnotations.length}/{medicalImage.annotations.length}
              </div>
              <p className="text-sm text-gray-600">Achados</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {formatTime(timeElapsed)}
              </div>
              <p className="text-sm text-gray-600">Tempo</p>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {hintsUsed}
              </div>
              <p className="text-sm text-gray-600">Dicas Usadas</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={resetGame} variant="outline" className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Jogar Novamente
            </Button>
            <Button onClick={() => window.location.reload()} className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Nova Imagem
            </Button>
          </div>
        </Card>

        {/* Diagnóstico e explicação */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Info className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-gray-900">Diagnóstico e Achados</h3>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Diagnóstico:</h4>
              <p className="text-blue-800">{medicalImage.metadata.diagnosis}</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Achados Esperados:</h4>
              {medicalImage.annotations.map((annotation) => (
                <div
                  key={annotation.id}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${
                    foundAnnotations.includes(annotation.id)
                      ? 'border-green-200 bg-green-50'
                      : 'border-red-200 bg-red-50'
                  }`}
                >
                  {foundAnnotations.includes(annotation.id) ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <h5 className="font-medium text-gray-900">{annotation.label}</h5>
                    <p className="text-sm text-gray-600">{annotation.description}</p>
                    <Badge className="mt-1" variant="outline">{annotation.points} pontos</Badge>
                  </div>
                </div>
              ))}
            </div>

            {medicalImage.metadata.learningPoints.length > 0 && (
              <div className="mt-6">
                <h4 className="font-medium text-gray-900 mb-3">Pontos de Aprendizado:</h4>
                <ul className="space-y-2">
                  {medicalImage.metadata.learningPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-sm text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header do jogo */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl">{getCategoryIcon(medicalImage.category)}</div>
            <div>
              <h2 className="font-semibold text-gray-900">{medicalImage.title}</h2>
              <p className="text-sm text-gray-600">{medicalImage.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Badge className={getDifficultyColor(medicalImage.difficulty)}>
              {medicalImage.difficulty === 'easy' ? 'Fácil' :
               medicalImage.difficulty === 'medium' ? 'Médio' : 'Difícil'}
            </Badge>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">{formatTime(timeElapsed)}</div>
              <div className="text-xs text-gray-500">tempo decorrido</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Status do jogo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{foundAnnotations.length}</div>
          <div className="text-sm text-gray-600">Achados Encontrados</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{medicalImage.annotations.length}</div>
          <div className="text-sm text-gray-600">Total de Achados</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{hintsUsed}</div>
          <div className="text-sm text-gray-600">Dicas Usadas</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{calculateScore()}</div>
          <div className="text-sm text-gray-600">Pontuação Atual</div>
        </Card>
      </div>

      {/* Área da imagem */}
      <Card className="relative">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              <span className="font-medium">Clique nas áreas suspeitas para identificar os achados</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={useHint}
                disabled={hintsUsed >= 3}
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                Dica ({3 - hintsUsed} restantes)
              </Button>
            </div>
          </div>
        </div>

        <div className="relative p-6">
          <div
            ref={imageRef}
            className="relative mx-auto cursor-crosshair"
            style={{
              maxWidth: '100%',
              maxHeight: '70vh',
              transform: `scale(${zoom}) translate(${imagePosition.x}px, ${imagePosition.y}px)`
            }}
            onClick={handleImageClick}
          >
            <img
              src={medicalImage.imageUrl}
              alt={medicalImage.title}
              className="w-full h-auto rounded-lg shadow-lg"
              draggable={false}
            />

            {/* Overlay das anotações encontradas */}
            {foundAnnotations.map(annotationId => {
              const annotation = medicalImage.annotations.find(a => a.id === annotationId)
              if (!annotation) return null

              return (
                <div
                  key={annotation.id}
                  className="absolute border-2 border-green-500 bg-green-500/20 rounded"
                  style={{
                    left: `${annotation.x}%`,
                    top: `${annotation.y}%`,
                    width: `${annotation.width}%`,
                    height: `${annotation.height}%`
                  }}
                >
                  <div className="absolute -top-8 left-0 bg-green-500 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                    {annotation.label}
                  </div>
                </div>
              )
            })}

            {/* Overlay das dicas */}
            {showHints && medicalImage.annotations.map(annotation => {
              if (foundAnnotations.includes(annotation.id)) return null

              return (
                <div
                  key={`hint-${annotation.id}`}
                  className="absolute border-2 border-yellow-400 bg-yellow-400/30 rounded animate-pulse"
                  style={{
                    left: `${annotation.x}%`,
                    top: `${annotation.y}%`,
                    width: `${annotation.width}%`,
                    height: `${annotation.height}%`
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* Controles de zoom */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.25))}
          >
            -
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setZoom(1)}
          >
            Reset
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setZoom(prev => Math.min(3, prev + 0.25))}
          >
            +
          </Button>
        </div>
      </Card>

      {/* Informações da imagem */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Info className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-gray-900">Informações Clínicas</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {medicalImage.metadata.patientAge && (
              <div className="flex justify-between">
                <span className="text-gray-600">Idade:</span>
                <span className="font-medium">{medicalImage.metadata.patientAge} anos</span>
              </div>
            )}

            {medicalImage.metadata.patientGender && (
              <div className="flex justify-between">
                <span className="text-gray-600">Sexo:</span>
                <span className="font-medium">
                  {medicalImage.metadata.patientGender === 'M' ? 'Masculino' : 'Feminino'}
                </span>
              </div>
            )}

            {medicalImage.metadata.technique && (
              <div className="flex justify-between">
                <span className="text-gray-600">Técnica:</span>
                <span className="font-medium">{medicalImage.metadata.technique}</span>
              </div>
            )}
          </div>

          {medicalImage.metadata.clinicalHistory && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">História Clínica:</h4>
              <p className="text-sm text-gray-600">{medicalImage.metadata.clinicalHistory}</p>
            </div>
          )}
        </div>
      </Card>

      {selectedAnnotation && (
        <Card className="p-4 border-green-200 bg-green-50">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-green-900">{selectedAnnotation.label}</h4>
              <p className="text-sm text-green-800 mt-1">{selectedAnnotation.description}</p>
              <Badge className="mt-2 bg-green-100 text-green-800">
                +{selectedAnnotation.points} pontos
              </Badge>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}