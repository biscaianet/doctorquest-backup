import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/lib/supabase/types'
import type { User } from '@/types'

type UserProfile = Database['public']['Tables']['user_profiles']['Row']
type UserProfileInsert = Database['public']['Tables']['user_profiles']['Insert']
type UserProfileUpdate = Database['public']['Tables']['user_profiles']['Update']

class UserService {
  private supabase = createClient()

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      const { data, error } = await this.supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error in getUserProfile:', error)
      return null
    }
  }

  async createUserProfile(profile: UserProfileInsert): Promise<UserProfile | null> {
    try {
      const { data, error } = await this.supabase
        .from('user_profiles')
        .insert(profile)
        .select()
        .single()

      if (error) {
        console.error('Error creating user profile:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in createUserProfile:', error)
      throw error
    }
  }

  async updateUserProfile(userId: string, updates: UserProfileUpdate): Promise<UserProfile | null> {
    try {
      const { data, error } = await this.supabase
        .from('user_profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId)
        .select()
        .single()

      if (error) {
        console.error('Error updating user profile:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in updateUserProfile:', error)
      throw error
    }
  }

  async getUserWithSubscription(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('users')
        .select(`
          *,
          user_profiles (*),
          user_subscriptions (
            *,
            subscription_plans (*)
          )
        `)
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Error fetching user with subscription:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error in getUserWithSubscription:', error)
      return null
    }
  }

  async getUserProgress(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select(`
          *,
          courses (id, title, thumbnail_url),
          course_modules (id, title)
        `)
        .eq('user_id', userId)
        .order('last_accessed_at', { ascending: false })

      if (error) {
        console.error('Error fetching user progress:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getUserProgress:', error)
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

  async unlockAchievement(userId: string, achievementId: string, progress = 100) {
    try {
      const { data, error } = await this.supabase
        .from('user_achievements')
        .upsert({
          user_id: userId,
          achievement_id: achievementId,
          progress,
          unlocked_at: new Date().toISOString(),
        })
        .select(`
          *,
          achievements (*)
        `)
        .single()

      if (error) {
        console.error('Error unlocking achievement:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in unlockAchievement:', error)
      throw error
    }
  }

  async getUserStats(userId: string) {
    try {
      // Get overall stats
      const [progressData, achievementsData, enrollmentsData] = await Promise.all([
        this.supabase
          .from('user_progress')
          .select('completion_percentage, quiz_score, time_spent_minutes')
          .eq('user_id', userId),

        this.supabase
          .from('user_achievements')
          .select('id')
          .eq('user_id', userId),

        this.supabase
          .from('course_enrollments')
          .select('id, completed_at')
          .eq('user_id', userId)
      ])

      const progress = progressData.data || []
      const achievements = achievementsData.data || []
      const enrollments = enrollmentsData.data || []

      // Calculate stats
      const totalTimeSpent = progress.reduce((acc, p) => acc + (p.time_spent_minutes || 0), 0)
      const totalQuizzes = progress.filter(p => p.quiz_score !== null).length
      const avgQuizScore = totalQuizzes > 0
        ? progress
            .filter(p => p.quiz_score !== null)
            .reduce((acc, p) => acc + (p.quiz_score || 0), 0) / totalQuizzes
        : 0
      const completedCourses = enrollments.filter(e => e.completed_at !== null).length
      const totalAchievements = achievements.length
      const avgProgress = progress.length > 0
        ? progress.reduce((acc, p) => acc + p.completion_percentage, 0) / progress.length
        : 0

      return {
        totalTimeSpent,
        avgQuizScore: Math.round(avgQuizScore),
        completedCourses,
        totalAchievements,
        avgProgress: Math.round(avgProgress),
        totalEnrollments: enrollments.length,
        currentStreak: await this.getCurrentStreak(userId),
      }
    } catch (error) {
      console.error('Error in getUserStats:', error)
      return {
        totalTimeSpent: 0,
        avgQuizScore: 0,
        completedCourses: 0,
        totalAchievements: 0,
        avgProgress: 0,
        totalEnrollments: 0,
        currentStreak: 0,
      }
    }
  }

  private async getCurrentStreak(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select('last_accessed_at')
        .eq('user_id', userId)
        .order('last_accessed_at', { ascending: false })
        .limit(30)

      if (error || !data) return 0

      // Calculate streak based on consecutive days of activity
      const today = new Date()
      let streak = 0
      let currentDate = new Date(today)

      for (const progress of data) {
        const accessDate = new Date(progress.last_accessed_at)
        const daysDiff = Math.floor((currentDate.getTime() - accessDate.getTime()) / (1000 * 60 * 60 * 24))

        if (daysDiff <= 1) {
          streak++
          currentDate = new Date(accessDate)
        } else {
          break
        }
      }

      return streak
    } catch (error) {
      console.error('Error calculating streak:', error)
      return 0
    }
  }
}

export const userService = new UserService()