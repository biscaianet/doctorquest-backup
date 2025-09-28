'use client'

import React, { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@/components/ui'
import { ImageAnalysisGame } from '@/components/game/ImageAnalysisGame'
import { sampleMedicalImages, getRandomImage, getImagesByCategory, getImagesByDifficulty } from '@/data/sample-medical-images'
import { MedicalImage, GameSession } from '@/types/game'
import {
  Gamepad2,
  Zap,
  Heart,
  Eye,
  Brain,
  Activity,
  Camera,
  Microscope,
  Stethoscope,
  Users,
  Trophy,
  Target,
  Clock,
  Play
} from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function GamePage() {
  const { t } = useLanguage()
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<MedicalImage | null>(null)
  const [gameResults, setGameResults] = useState<GameSession[]>([])

  const handleGameComplete = (session: GameSession) => {
    setGameResults(prev => [...prev, session])
    console.log('Game completed:', session)
  }

  const handleBackToGames = () => {
    setSelectedGame(null)
    setSelectedImage(null)
  }

  const startImageAnalysisGame = (category?: string, difficulty?: 'easy' | 'medium' | 'hard') => {
    let image: MedicalImage

    if (category) {
      const categoryImages = getImagesByCategory(category)
      image = categoryImages[Math.floor(Math.random() * categoryImages.length)]
    } else if (difficulty) {
      const difficultyImages = getImagesByDifficulty(difficulty)
      image = difficultyImages[Math.floor(Math.random() * difficultyImages.length)]
    } else {
      image = getRandomImage()
    }

    setSelectedImage(image)
    setSelectedGame('image-analysis')
  }

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      'ecg': <Activity className="h-8 w-8 text-red-600" />,
      'xray': <Camera className="h-8 w-8 text-blue-600" />,
      'ct': <Brain className="h-8 w-8 text-purple-600" />,
      'mri': <Brain className="h-8 w-8 text-green-600" />,
      'pathology': <Microscope className="h-8 w-8 text-orange-600" />,
      'dermatology': <Eye className="h-8 w-8 text-pink-600" />
    }
    return icons[category] || <Stethoscope className="h-8 w-8 text-gray-600" />
  }

  const getCategoryImages = (category: string) => {
    return sampleMedicalImages.filter(img => img.category === category)
  }

  if (selectedGame === 'image-analysis' && selectedImage) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBackToGames}
            >
              {t('game.backToGames')}
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('game.imageAnalysis.title')}</h1>
              <p className="text-gray-600">{t('game.imageAnalysis.subtitle')}</p>
            </div>
          </div>

          <ImageAnalysisGame
            medicalImage={selectedImage}
            onComplete={handleGameComplete}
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
            <h1 className="text-2xl font-bold text-gray-900">{t('game.title')}</h1>
            <p className="text-gray-600">{t('game.subtitle')}</p>
          </div>
          <Button variant="outline">
            <Trophy className="h-4 w-4 mr-2" />
            {t('game.myResults')}
          </Button>
        </div>

        {/* Estatísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Gamepad2 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{sampleMedicalImages.length}</p>
                <p className="text-sm text-gray-600">{t('game.stats.availableImages')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{gameResults.length}</p>
                <p className="text-sm text-gray-600">{t('game.stats.completedGames')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {gameResults.length > 0
                    ? Math.round(gameResults.reduce((acc, r) => acc + r.score, 0) / gameResults.length)
                    : 0}%
                </p>
                <p className="text-sm text-gray-600">{t('game.stats.averageScore')}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Jogo principal: Análise de Imagens Médicas */}
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('game.imageAnalysis.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('game.imageAnalysis.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Button
              onClick={() => startImageAnalysisGame()}
              className="h-20 text-left"
              variant="outline"
            >
              <div className="flex items-center gap-4 w-full">
                <Play className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold">{t('game.modes.random.title')}</div>
                  <div className="text-sm text-gray-600">{t('game.modes.random.description')}</div>
                </div>
              </div>
            </Button>

            <Button
              onClick={() => startImageAnalysisGame(undefined, 'easy')}
              className="h-20 text-left"
              variant="outline"
            >
              <div className="flex items-center gap-4 w-full">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">F</span>
                </div>
                <div>
                  <div className="font-semibold">{t('game.modes.easy.title')}</div>
                  <div className="text-sm text-gray-600">{t('game.modes.easy.description')}</div>
                </div>
              </div>
            </Button>

            <Button
              onClick={() => startImageAnalysisGame(undefined, 'hard')}
              className="h-20 text-left"
              variant="outline"
            >
              <div className="flex items-center gap-4 w-full">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold">D</span>
                </div>
                <div>
                  <div className="font-semibold">{t('game.modes.hard.title')}</div>
                  <div className="text-sm text-gray-600">{t('game.modes.hard.description')}</div>
                </div>
              </div>
            </Button>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">{t('game.categories.title')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { category: 'ecg', name: t('game.categories.ecg'), count: getCategoryImages('ecg').length },
                { category: 'xray', name: t('game.categories.xray'), count: getCategoryImages('xray').length },
                { category: 'ct', name: t('game.categories.ct'), count: getCategoryImages('ct').length },
                { category: 'mri', name: t('game.categories.mri'), count: getCategoryImages('mri').length },
                { category: 'pathology', name: t('game.categories.pathology'), count: getCategoryImages('pathology').length },
                { category: 'dermatology', name: t('game.categories.dermatology'), count: getCategoryImages('dermatology').length }
              ].map((cat) => (
                <Button
                  key={cat.category}
                  onClick={() => startImageAnalysisGame(cat.category)}
                  variant="outline"
                  className="h-24 flex-col"
                  disabled={cat.count === 0}
                >
                  <div className="mb-2">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm">{cat.name}</div>
                    <div className="text-xs text-gray-500">{cat.count} {t('game.categories.images')}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Outros jogos (placeholder) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: t('game.otherGames.quickDiagnosis.title'),
              description: t('game.otherGames.quickDiagnosis.description'),
              icon: Brain,
              color: 'bg-green-100',
              level: t('game.levels.intermediate'),
              available: false
            },
            {
              title: t('game.otherGames.virtualAnatomy.title'),
              description: t('game.otherGames.virtualAnatomy.description'),
              icon: Heart,
              color: 'bg-red-100',
              level: t('game.levels.basic'),
              available: false
            },
            {
              title: t('game.otherGames.emergencySimulator.title'),
              description: t('game.otherGames.emergencySimulator.description'),
              icon: Zap,
              color: 'bg-yellow-100',
              level: t('game.levels.advanced'),
              available: false
            },
            {
              title: t('game.otherGames.medicationQuiz.title'),
              description: t('game.otherGames.medicationQuiz.description'),
              icon: Gamepad2,
              color: 'bg-purple-100',
              level: t('game.levels.intermediate'),
              available: false
            },
            {
              title: t('game.otherGames.clinicalCases.title'),
              description: t('game.otherGames.clinicalCases.description'),
              icon: Stethoscope,
              color: 'bg-indigo-100',
              level: t('game.levels.advanced'),
              available: false
            }
          ].map((game, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow opacity-60">
              <CardHeader>
                <div className={`w-full h-32 ${game.color} rounded-lg mb-4 flex items-center justify-center`}>
                  <game.icon className="h-12 w-12 text-gray-500" />
                </div>
                <CardTitle className="text-gray-700">{game.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 text-sm mb-4">
                  {game.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-gray-500">
                    {game.level}
                  </Badge>
                  <Badge variant="outline" className="text-orange-600">
                    {t('game.comingSoon')}
                  </Badge>
                </div>
                <Button className="w-full" disabled>
                  {t('game.inDevelopment')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Resultados recentes */}
        {gameResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">{t('game.recentResults.title')}</h2>
            <div className="grid gap-4">
              {gameResults.slice(-3).reverse().map((result, index) => {
                const image = sampleMedicalImages.find(img => img.id === result.imageId)
                return (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">
                          {image && getCategoryIcon(image.category)}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{image?.title || t('game.recentResults.image')}</h3>
                          <p className="text-sm text-gray-600">
                            {result.foundAnnotations.length}/{result.totalAnnotations} {t('game.recentResults.findings')} • {result.score} {t('game.recentResults.points')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{result.score}%</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {Math.floor(result.timeSpent / 60)}:{(result.timeSpent % 60).toString().padStart(2, '0')}
                        </div>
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