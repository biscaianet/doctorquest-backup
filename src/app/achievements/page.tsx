'use client'

import React from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Badge, Progress } from '@/components/ui'
import { Trophy, Star, Target, Medal, Crown, Award } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function AchievementsPage() {
  const { t } = useLanguage()
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black">{t('achievements.title')}</h1>
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            <span className="text-black font-semibold">12/24 {t('achievements.progressStats')}</span>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Crown className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-black">3</div>
              <div className="text-sm text-gray-600">{t('achievements.stats.gold')}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Medal className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-black">5</div>
              <div className="text-sm text-gray-600">{t('achievements.stats.silver')}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-black">4</div>
              <div className="text-sm text-gray-600">{t('achievements.stats.bronze')}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-black">50%</div>
              <div className="text-sm text-gray-600">{t('achievements.stats.totalProgress')}</div>
            </CardContent>
          </Card>
        </div>

        {/* Achievement Categories */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-black mb-4">{t('achievements.categories.learning.title')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: t('achievements.learningAchievements.firstStep.title'),
                  description: t('achievements.learningAchievements.firstStep.description'),
                  icon: Star,
                  earned: true,
                  progress: 100,
                  type: 'bronze'
                },
                {
                  title: t('achievements.learningAchievements.dedicatedStudent.title'),
                  description: t('achievements.learningAchievements.dedicatedStudent.description'),
                  icon: Trophy,
                  earned: true,
                  progress: 100,
                  type: 'silver'
                },
                {
                  title: t('achievements.learningAchievements.knowledgeMaster.title'),
                  description: t('achievements.learningAchievements.knowledgeMaster.description'),
                  icon: Crown,
                  earned: false,
                  progress: 60,
                  type: 'gold'
                }
              ].map((achievement, index) => (
                <Card key={index} className={`${achievement.earned ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200' : 'opacity-75'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${achievement.earned ? 'bg-yellow-100' : 'bg-gray-100'}`}>
                        <achievement.icon className={`h-6 w-6 ${achievement.earned ? 'text-yellow-600' : 'text-gray-400'}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-black">{achievement.title}</h3>
                        <Badge variant={achievement.earned ? 'success' : 'outline'} className="text-xs">
                          {achievement.type.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{t('achievements.labels.progress')}</span>
                        <span className="text-black">{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black mb-4">{t('achievements.categories.quiz.title')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: t('achievements.quizAchievements.firstVictory.title'),
                  description: t('achievements.quizAchievements.firstVictory.description'),
                  icon: Target,
                  earned: true,
                  progress: 100,
                  type: 'bronze'
                },
                {
                  title: t('achievements.quizAchievements.perfectSequence.title'),
                  description: t('achievements.quizAchievements.perfectSequence.description'),
                  icon: Medal,
                  earned: false,
                  progress: 80,
                  type: 'silver'
                },
                {
                  title: t('achievements.quizAchievements.quizMaster.title'),
                  description: t('achievements.quizAchievements.quizMaster.description'),
                  icon: Crown,
                  earned: false,
                  progress: 30,
                  type: 'gold'
                }
              ].map((achievement, index) => (
                <Card key={index} className={`${achievement.earned ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200' : 'opacity-75'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${achievement.earned ? 'bg-blue-100' : 'bg-gray-100'}`}>
                        <achievement.icon className={`h-6 w-6 ${achievement.earned ? 'text-blue-600' : 'text-gray-400'}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-black">{achievement.title}</h3>
                        <Badge variant={achievement.earned ? 'success' : 'outline'} className="text-xs">
                          {achievement.type.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{t('achievements.labels.progress')}</span>
                        <span className="text-black">{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}