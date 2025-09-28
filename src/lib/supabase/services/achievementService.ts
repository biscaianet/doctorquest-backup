import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/lib/supabase/types'
import { userService } from './userService'

type Achievement = Database['public']['Tables']['achievements']['Row']
type UserAchievement = Database['public']['Tables']['user_achievements']['Row']

interface AchievementWithProgress extends Achievement {
  user_progress?: number
  is_unlocked?: boolean
  unlocked_at?: string
}

interface AchievementRequirement {
  type: 'course_completion' | 'quiz_score' | 'streak_days' | 'total_time' | 'specialty_mastery'
  value: number
  specialty?: string
  description: string
}

class AchievementService {
  private supabase = createClient()

  async getAllAchievements(userId?: string): Promise<AchievementWithProgress[]> {
    try {
      const { data: achievements, error } = await this.supabase
        .from('achievements')
        .select('*')
        .order('category')
        .order('points') as { data: any[] | null, error: any }

      if (error) {
        console.error('Error fetching achievements:', error)
        return []
      }

      if (!userId) {
        return achievements || []
      }

      // Get user's achievement progress
      const { data: userAchievements } = await this.supabase
        .from('user_achievements')
        .select('*')
        .eq('user_id', userId) as { data: any[] | null }

      const userAchievementMap = new Map(
        userAchievements?.map(ua => [ua.achievement_id, ua]) || []
      )

      // Calculate progress for each achievement
      const achievementsWithProgress = await Promise.all(
        (achievements || []).map(async achievement => {
          const userAchievement = userAchievementMap.get(achievement.id)

          if (userAchievement) {
            return {
              ...achievement,
              user_progress: userAchievement.progress,
              is_unlocked: true,
              unlocked_at: userAchievement.unlocked_at
            }
          }

          // Calculate current progress
          const progress = await this.calculateAchievementProgress(userId, achievement)

          return {
            ...achievement,
            user_progress: progress,
            is_unlocked: false
          }
        })
      )

      return achievementsWithProgress
    } catch (error) {
      console.error('Error in getAllAchievements:', error)
      return []
    }
  }

  async getUserAchievements(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('user_achievements')
        .select(`
          *,
          achievements (*)
        `)
        .eq('user_id', userId)
        .order('unlocked_at', { ascending: false })

      if (error) {
        console.error('Error fetching user achievements:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getUserAchievements:', error)
      return []
    }
  }

  async checkAndUnlockAchievements(userId: string): Promise<Achievement[]> {
    try {
      // Get all achievements user hasn't unlocked yet
      const { data: unlockedAchievements } = await this.supabase
        .from('user_achievements')
        .select('achievement_id')
        .eq('user_id', userId) as { data: any[] | null }

      const unlockedIds = new Set(
        unlockedAchievements?.map(ua => ua.achievement_id) || []
      )

      const { data: allAchievements } = await this.supabase
        .from('achievements')
        .select('*') as { data: any[] | null }

      if (!allAchievements) return []

      const availableAchievements = allAchievements.filter(
        achievement => !unlockedIds.has(achievement.id)
      )

      const newlyUnlocked: Achievement[] = []

      // Check each available achievement
      for (const achievement of availableAchievements) {
        const progress = await this.calculateAchievementProgress(userId, achievement)

        if (progress >= 100) {
          // Unlock the achievement
          const unlocked = await this.unlockAchievement(userId, achievement.id, progress)
          if (unlocked) {
            newlyUnlocked.push(achievement)
          }
        }
      }

      return newlyUnlocked
    } catch (error) {
      console.error('Error in checkAndUnlockAchievements:', error)
      return []
    }
  }

  async unlockAchievement(
    userId: string,
    achievementId: string,
    progress = 100
  ): Promise<boolean> {
    try {
      // @ts-ignore
      const { error } = await this.supabase
        .from('user_achievements')
        .insert({
          user_id: userId,
          achievement_id: achievementId,
          progress,
          unlocked_at: new Date().toISOString()
        })

      if (error) {
        console.error('Error unlocking achievement:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in unlockAchievement:', error)
      return false
    }
  }

  private async calculateAchievementProgress(
    userId: string,
    achievement: Achievement
  ): Promise<number> {
    try {
      const requirements = achievement.requirements as unknown as AchievementRequirement[]
      if (!Array.isArray(requirements) || requirements.length === 0) {
        return 0
      }

      // For now, we'll handle the first requirement
      // In a more complex system, you might need to handle multiple requirements
      const requirement = requirements[0]

      switch (requirement.type) {
        case 'course_completion':
          return await this.calculateCourseCompletionProgress(userId, requirement.value)

        case 'quiz_score':
          return await this.calculateQuizScoreProgress(userId, requirement.value)

        case 'streak_days':
          return await this.calculateStreakProgress(userId, requirement.value)

        case 'total_time':
          return await this.calculateTimeProgress(userId, requirement.value)

        case 'specialty_mastery':
          return await this.calculateSpecialtyProgress(userId, requirement.specialty!, requirement.value)

        default:
          return 0
      }
    } catch (error) {
      console.error('Error calculating achievement progress:', error)
      return 0
    }
  }

  private async calculateCourseCompletionProgress(userId: string, target: number): Promise<number> {
    try {
      const { data, error } = await this.supabase
        .from('course_enrollments')
        .select('id')
        .eq('user_id', userId)
        .not('completed_at', 'is', null)

      if (error) {
        console.error('Error calculating course completion progress:', error)
        return 0
      }

      const completed = data?.length || 0
      return Math.min(Math.round((completed / target) * 100), 100)
    } catch (error) {
      console.error('Error in calculateCourseCompletionProgress:', error)
      return 0
    }
  }

  private async calculateQuizScoreProgress(userId: string, targetScore: number): Promise<number> {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select('quiz_score')
        .eq('user_id', userId)
        .not('quiz_score', 'is', null)
        .order('quiz_score', { ascending: false })
        .limit(1)

      if (error || !data || data.length === 0) {
        return 0
      }

      const bestScore = data[0].quiz_score || 0
      return bestScore >= targetScore ? 100 : Math.round((bestScore / targetScore) * 100)
    } catch (error) {
      console.error('Error in calculateQuizScoreProgress:', error)
      return 0
    }
  }

  private async calculateStreakProgress(userId: string, targetDays: number): Promise<number> {
    try {
      const userStats = await userService.getUserStats(userId)
      const currentStreak = userStats.currentStreak || 0
      return Math.min(Math.round((currentStreak / targetDays) * 100), 100)
    } catch (error) {
      console.error('Error in calculateStreakProgress:', error)
      return 0
    }
  }

  private async calculateTimeProgress(userId: string, targetMinutes: number): Promise<number> {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select('time_spent_minutes')
        .eq('user_id', userId)

      if (error) {
        console.error('Error calculating time progress:', error)
        return 0
      }

      const totalTime = data?.reduce((sum, progress) => sum + (progress.time_spent_minutes || 0), 0) || 0
      return Math.min(Math.round((totalTime / targetMinutes) * 100), 100)
    } catch (error) {
      console.error('Error in calculateTimeProgress:', error)
      return 0
    }
  }

  private async calculateSpecialtyProgress(
    userId: string,
    specialty: string,
    targetCourses: number
  ): Promise<number> {
    try {
      const { data, error } = await this.supabase
        .from('course_enrollments')
        .select(`
          completed_at,
          courses!inner (specialty)
        `)
        .eq('user_id', userId)
        .eq('courses.specialty', specialty)
        .not('completed_at', 'is', null)

      if (error) {
        console.error('Error calculating specialty progress:', error)
        return 0
      }

      const completedInSpecialty = data?.length || 0
      return Math.min(Math.round((completedInSpecialty / targetCourses) * 100), 100)
    } catch (error) {
      console.error('Error in calculateSpecialtyProgress:', error)
      return 0
    }
  }

  // Predefined achievements
  async seedAchievements() {
    try {
      const achievements = [
        // Course Completion Achievements
        {
          title: 'Primeiro Passo',
          description: 'Complete seu primeiro curso',
          icon: '🎯',
          category: 'course_completion',
          points: 100,
          rarity: 'common' as const,
          requirements: [{
            type: 'course_completion' as const,
            value: 1,
            description: 'Completar 1 curso'
          }]
        },
        {
          title: 'Dedicado',
          description: 'Complete 5 cursos',
          icon: '📚',
          category: 'course_completion',
          points: 500,
          rarity: 'rare' as const,
          requirements: [{
            type: 'course_completion' as const,
            value: 5,
            description: 'Completar 5 cursos'
          }]
        },
        {
          title: 'Especialista',
          description: 'Complete 10 cursos',
          icon: '🏆',
          category: 'course_completion',
          points: 1000,
          rarity: 'epic' as const,
          requirements: [{
            type: 'course_completion' as const,
            value: 10,
            description: 'Completar 10 cursos'
          }]
        },

        // Quiz Mastery Achievements
        {
          title: 'Nota Máxima',
          description: 'Alcance 100% em um quiz',
          icon: '⭐',
          category: 'quiz_mastery',
          points: 200,
          rarity: 'common' as const,
          requirements: [{
            type: 'quiz_score' as const,
            value: 100,
            description: 'Obter 100% em um quiz'
          }]
        },
        {
          title: 'Perfeccionista',
          description: 'Mantenha média acima de 90%',
          icon: '🎖️',
          category: 'quiz_mastery',
          points: 750,
          rarity: 'epic' as const,
          requirements: [{
            type: 'quiz_score' as const,
            value: 90,
            description: 'Manter média de 90% nos quizzes'
          }]
        },

        // Streak Achievements
        {
          title: 'Constância',
          description: 'Estude por 7 dias consecutivos',
          icon: '🔥',
          category: 'streak',
          points: 300,
          rarity: 'rare' as const,
          requirements: [{
            type: 'streak_days' as const,
            value: 7,
            description: 'Estudar por 7 dias seguidos'
          }]
        },
        {
          title: 'Maratonista',
          description: 'Estude por 30 dias consecutivos',
          icon: '🚀',
          category: 'streak',
          points: 1500,
          rarity: 'legendary' as const,
          requirements: [{
            type: 'streak_days' as const,
            value: 30,
            description: 'Estudar por 30 dias seguidos'
          }]
        },

        // Time-based Achievements
        {
          title: 'Estudioso',
          description: 'Acumule 10 horas de estudo',
          icon: '⏰',
          category: 'learning_time',
          points: 400,
          rarity: 'common' as const,
          requirements: [{
            type: 'total_time' as const,
            value: 600, // 10 hours in minutes
            description: 'Estudar por 10 horas no total'
          }]
        },
        {
          title: 'Maestre do Tempo',
          description: 'Acumule 100 horas de estudo',
          icon: '🕐',
          category: 'learning_time',
          points: 2000,
          rarity: 'legendary' as const,
          requirements: [{
            type: 'total_time' as const,
            value: 6000, // 100 hours in minutes
            description: 'Estudar por 100 horas no total'
          }]
        },

        // Specialty Achievements
        {
          title: 'Cardiologista',
          description: 'Complete 3 cursos de Cardiologia',
          icon: '❤️',
          category: 'specialty_expert',
          points: 600,
          rarity: 'rare' as const,
          requirements: [{
            type: 'specialty_mastery' as const,
            value: 3,
            specialty: 'cardiology',
            description: 'Completar 3 cursos de Cardiologia'
          }]
        },
        {
          title: 'Neurologista',
          description: 'Complete 3 cursos de Neurologia',
          icon: '🧠',
          category: 'specialty_expert',
          points: 600,
          rarity: 'rare' as const,
          requirements: [{
            type: 'specialty_mastery' as const,
            value: 3,
            specialty: 'neurology',
            description: 'Completar 3 cursos de Neurologia'
          }]
        }
      ]

      for (const achievement of achievements) {
        const { error } = await this.supabase
          .from('achievements')
          .upsert(achievement, { onConflict: 'title' })

        if (error) {
          console.error('Error seeding achievement:', achievement.title, error)
        }
      }

      console.log('Achievements seeded successfully')
    } catch (error) {
      console.error('Error seeding achievements:', error)
    }
  }

  async getLeaderboard(limit = 10) {
    try {
      const { data, error } = await this.supabase
        .from('user_achievements')
        .select(`
          user_id,
          achievements (points),
          users (name, avatar_url)
        `)

      if (error) {
        console.error('Error fetching leaderboard:', error)
        return []
      }

      // Calculate total points per user
      const userPoints = new Map<string, { user: any, totalPoints: number }>()

      data?.forEach(userAchievement => {
        const userId = userAchievement.user_id
        const points = (userAchievement.achievements as any)?.points || 0
        const user = userAchievement.users

        if (userPoints.has(userId)) {
          userPoints.get(userId)!.totalPoints += points
        } else {
          userPoints.set(userId, { user, totalPoints: points })
        }
      })

      // Sort by points and return top users
      return Array.from(userPoints.values())
        .sort((a, b) => b.totalPoints - a.totalPoints)
        .slice(0, limit)
        .map((entry, index) => ({
          rank: index + 1,
          user: entry.user,
          totalPoints: entry.totalPoints
        }))
    } catch (error) {
      console.error('Error in getLeaderboard:', error)
      return []
    }
  }
}

export const achievementService = new AchievementService()