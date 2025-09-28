'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import AppLayout from '@/components/layout/AppLayout'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CircularProgress,
  Progress,
  Badge,
  Avatar,
  LoadingPage,
  EmptyState,
  Button
} from '@/components/ui'
import { userService, courseService, achievementService } from '@/lib/supabase/services'
import {
  BookOpen,
  Trophy,
  Clock,
  Target,
  TrendingUp,
  Play,
  Award,
  Calendar,
  Users,
  Star,
  ChevronRight,
  Flame
} from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface DashboardData {
  userStats: {
    totalTimeSpent: number
    avgQuizScore: number
    completedCourses: number
    totalAchievements: number
    avgProgress: number
    totalEnrollments: number
    currentStreak: number
  }
  enrolledCourses: any[]
  recentAchievements: any[]
  weeklyProgress: { day: string; minutes: number }[]
}

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const { t } = useLanguage()
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user && !loading) {
      fetchDashboardData()
    }
  }, [user, loading])

  const fetchDashboardData = async () => {
    if (!user) return

    try {
      setIsLoading(true)

      const [userStats, enrolledCourses, recentAchievements] = await Promise.all([
        userService.getUserStats(user.id),
        courseService.getUserEnrolledCourses(user.id),
        achievementService.getUserAchievements(user.id)
      ])

      // Mock weekly progress data
      const weeklyProgress = [
        { day: t('dashboard.weeklyProgress.days.sunday'), minutes: 30 },
        { day: t('dashboard.weeklyProgress.days.monday'), minutes: 45 },
        { day: t('dashboard.weeklyProgress.days.tuesday'), minutes: 60 },
        { day: t('dashboard.weeklyProgress.days.wednesday'), minutes: 25 },
        { day: t('dashboard.weeklyProgress.days.thursday'), minutes: 80 },
        { day: t('dashboard.weeklyProgress.days.friday'), minutes: 55 },
        { day: t('dashboard.weeklyProgress.days.saturday'), minutes: 40 },
      ]

      setDashboardData({
        userStats,
        enrolledCourses: enrolledCourses.slice(0, 3), // Show only first 3
        recentAchievements: recentAchievements.slice(0, 4), // Show only first 4
        weeklyProgress
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (loading || isLoading) {
    return (
      <AppLayout>
        <LoadingPage message={t('dashboard.loading')} />
      </AppLayout>
    )
  }

  if (!user) {
    return (
      <AppLayout>
        <EmptyState
          title={t('dashboard.unauthorized.title')}
          description={t('dashboard.unauthorized.description')}
          action={
            <Link href="/auth/login">
              <Button>{t('dashboard.unauthorized.loginButton')}</Button>
            </Link>
          }
        />
      </AppLayout>
    )
  }

  const { userStats, enrolledCourses, recentAchievements, weeklyProgress } = dashboardData || {}

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">
              {t('dashboard.greeting')}, {('user_metadata' in user ? user.user_metadata?.name : user.name) || 'Estudante'}! 👋
            </h1>
            <p className="text-neutral-600 mt-1">
              {t('dashboard.subtitle')}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {userStats?.currentStreak && userStats.currentStreak > 0 && (
              <div className="flex items-center space-x-2 bg-orange-50 px-3 py-2 rounded-lg border border-orange-200">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-700">
                  {userStats.currentStreak} {t('dashboard.streak')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{t('dashboard.stats.completedCourses')}</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {userStats?.completedCourses || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{t('dashboard.stats.quizAverage')}</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {userStats?.avgQuizScore || 0}%
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-secondary-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{t('dashboard.stats.studyHours')}</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {Math.round((userStats?.totalTimeSpent || 0) / 60)}h
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{t('dashboard.stats.achievements')}</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {userStats?.totalAchievements || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    {t('dashboard.continueLearning.title')}
                  </CardTitle>
                  <Link href="/courses">
                    <Button variant="ghost" size="sm">
                      {t('dashboard.continueLearning.viewAll')}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {enrolledCourses && enrolledCourses.length > 0 ? (
                  <div className="space-y-4">
                    {enrolledCourses.map((enrollment) => (
                      <div key={enrollment.id} className="flex items-center space-x-4 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-neutral-900 truncate">
                            {enrollment.courses.title}
                          </h3>
                          <p className="text-sm text-neutral-500">
                            {enrollment.courses.specialty}
                          </p>
                          <div className="mt-2">
                            <Progress value={enrollment.progress_percentage || 0} />
                            <p className="text-xs text-neutral-500 mt-1">
                              {enrollment.progress_percentage || 0}% {t('dashboard.continueLearning.completed')}
                            </p>
                          </div>
                        </div>
                        <Link href={`/courses/${enrollment.courses.id}`}>
                          <Button size="sm">
                            {t('dashboard.continueLearning.continueButton')}
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon="📚"
                    title={t('dashboard.continueLearning.noCourses.title')}
                    description={t('dashboard.continueLearning.noCourses.description')}
                    action={
                      <Link href="/courses">
                        <Button>{t('dashboard.continueLearning.noCourses.button')}</Button>
                      </Link>
                    }
                  />
                )}
              </CardContent>
            </Card>

            {/* Weekly Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {t('dashboard.weeklyProgress.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-32 space-x-2">
                  {weeklyProgress?.map((day, index) => (
                    <div key={day.day} className="flex flex-col items-center flex-1">
                      <div
                        className="w-full bg-gradient-to-t from-primary-500 to-secondary-500 rounded-t-sm transition-all duration-300 hover:opacity-80"
                        style={{
                          height: `${Math.max((day.minutes / 80) * 100, 8)}%`,
                        }}
                      />
                      <span className="text-xs text-neutral-600 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm text-neutral-600">
                    {t('dashboard.weeklyProgress.totalWeek')} {weeklyProgress?.reduce((acc, day) => acc + day.minutes, 0) || 0} min
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Overall Progress */}
            <Card>
              <CardHeader>
                <CardTitle>{t('dashboard.overallProgress.title')}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <CircularProgress
                  value={userStats?.avgProgress || 0}
                  size={100}
                  strokeWidth={8}
                >
                  <span className="text-lg font-bold text-neutral-700">
                    {userStats?.avgProgress || 0}%
                  </span>
                </CircularProgress>
                <p className="text-sm text-neutral-600 mt-3 text-center">
                  {userStats?.totalEnrollments || 0} {t('dashboard.overallProgress.coursesInProgress')}
                </p>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    {t('dashboard.recentAchievements.title')}
                  </CardTitle>
                  <Link href="/achievements">
                    <Button variant="ghost" size="sm">
                      {t('dashboard.recentAchievements.viewAll')}
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {recentAchievements && recentAchievements.length > 0 ? (
                  <div className="space-y-3">
                    {recentAchievements.map((userAchievement) => (
                      <div key={userAchievement.id} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm">{userAchievement.achievements.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm text-neutral-900 truncate">
                            {userAchievement.achievements.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <Badge variant="success">
                              +{userAchievement.achievements.points} pts
                            </Badge>
                            <span className="text-xs text-neutral-500">
                              {new Date(userAchievement.unlocked_at).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon="🏆"
                    title={t('dashboard.recentAchievements.noAchievements.title')}
                    description={t('dashboard.recentAchievements.noAchievements.description')}
                  />
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>{t('dashboard.quickActions.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/quiz">
                  <Button variant="outline" className="w-full justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    {t('dashboard.quickActions.takeQuiz')}
                  </Button>
                </Link>
                <Link href="/game">
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="w-4 h-4 mr-2" />
                    {t('dashboard.quickActions.imageGame')}
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    {t('dashboard.quickActions.exploreCourses')}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}