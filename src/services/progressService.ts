// Progress Service - Abstract layer for user progress tracking
// Currently uses localStorage, but ready for Supabase migration

import { QuizResult } from '@/types/course'
import {
  DatabaseUserProgress,
  DatabaseLessonProgress,
  DatabaseQuizAttempt
} from '@/types/database'

// Configuration flag for data source
const USE_DATABASE = process.env.NEXT_PUBLIC_USE_DATABASE === 'true'

export interface UserProgress {
  courseId: string
  userId: string
  currentLessonId?: string
  completedLessons: Set<string>
  completionPercentage: number
  startedAt: Date
  lastAccessedAt: Date
  completedAt?: Date
}

export interface LessonProgress {
  lessonId: string
  userId: string
  isCompleted: boolean
  completionPercentage: number
  timeSpentMinutes?: number
  completedAt?: Date
}

export interface ProgressServiceInterface {
  getUserCourseProgress(userId: string, courseId: string): Promise<UserProgress | null>
  updateUserCourseProgress(progress: Partial<UserProgress> & { userId: string; courseId: string }): Promise<void>
  getUserLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | null>
  updateLessonProgress(progress: Partial<LessonProgress> & { userId: string; lessonId: string }): Promise<void>
  markLessonComplete(userId: string, lessonId: string): Promise<void>
  saveQuizAttempt(userId: string, quizId: string, result: QuizResult): Promise<void>
  getUserQuizAttempts(userId: string, quizId: string): Promise<QuizResult[]>
  getCourseCompletionStats(courseId: string): Promise<{ totalUsers: number; completionRate: number }>
}

class LocalStorageProgressService implements ProgressServiceInterface {
  private getStorageKey(type: string, userId: string, entityId: string): string {
    return `progress_${type}_${userId}_${entityId}`
  }

  async getUserCourseProgress(userId: string, courseId: string): Promise<UserProgress | null> {
    const key = this.getStorageKey('course', userId, courseId)
    const stored = localStorage.getItem(key)

    if (!stored) return null

    try {
      const data = JSON.parse(stored)
      return {
        ...data,
        completedLessons: new Set(data.completedLessons || []),
        startedAt: new Date(data.startedAt),
        lastAccessedAt: new Date(data.lastAccessedAt),
        completedAt: data.completedAt ? new Date(data.completedAt) : undefined
      }
    } catch {
      return null
    }
  }

  async updateUserCourseProgress(progress: Partial<UserProgress> & { userId: string; courseId: string }): Promise<void> {
    const key = this.getStorageKey('course', progress.userId, progress.courseId)
    const existing = await this.getUserCourseProgress(progress.userId, progress.courseId)

    const updated = {
      ...existing,
      ...progress,
      completedLessons: Array.from(progress.completedLessons || existing?.completedLessons || []),
      lastAccessedAt: new Date().toISOString()
    }

    localStorage.setItem(key, JSON.stringify(updated))
  }

  async getUserLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | null> {
    const key = this.getStorageKey('lesson', userId, lessonId)
    const stored = localStorage.getItem(key)

    if (!stored) return null

    try {
      const data = JSON.parse(stored)
      return {
        ...data,
        completedAt: data.completedAt ? new Date(data.completedAt) : undefined
      }
    } catch {
      return null
    }
  }

  async updateLessonProgress(progress: Partial<LessonProgress> & { userId: string; lessonId: string }): Promise<void> {
    const key = this.getStorageKey('lesson', progress.userId, progress.lessonId)
    const existing = await this.getUserLessonProgress(progress.userId, progress.lessonId)

    const updated = {
      ...existing,
      ...progress,
      userId: progress.userId,
      lessonId: progress.lessonId
    }

    localStorage.setItem(key, JSON.stringify(updated))
  }

  async markLessonComplete(userId: string, lessonId: string): Promise<void> {
    await this.updateLessonProgress({
      userId,
      lessonId,
      isCompleted: true,
      completionPercentage: 100,
      completedAt: new Date()
    })
  }

  async saveQuizAttempt(userId: string, quizId: string, result: QuizResult): Promise<void> {
    const key = this.getStorageKey('quiz_attempts', userId, quizId)
    const existing = localStorage.getItem(key)
    const attempts: QuizResult[] = existing ? JSON.parse(existing) : []

    attempts.push({
      ...result,
      userId,
      quizId,
      completedAt: new Date()
    })

    localStorage.setItem(key, JSON.stringify(attempts))
  }

  async getUserQuizAttempts(userId: string, quizId: string): Promise<QuizResult[]> {
    const key = this.getStorageKey('quiz_attempts', userId, quizId)
    const stored = localStorage.getItem(key)

    if (!stored) return []

    try {
      const attempts = JSON.parse(stored)
      return attempts.map((attempt: any) => ({
        ...attempt,
        completedAt: new Date(attempt.completedAt)
      }))
    } catch {
      return []
    }
  }

  async getCourseCompletionStats(courseId: string): Promise<{ totalUsers: number; completionRate: number }> {
    // For localStorage, we can't easily get stats across all users
    // This is a limitation that will be resolved with database migration
    return { totalUsers: 0, completionRate: 0 }
  }
}

class DatabaseProgressService implements ProgressServiceInterface {
  // This will be implemented when migrating to Supabase

  async getUserCourseProgress(userId: string, courseId: string): Promise<UserProgress | null> {
    // TODO: Implement Supabase query
    // const { data, error } = await supabase
    //   .from('user_course_progress')
    //   .select('*')
    //   .eq('user_id', userId)
    //   .eq('course_id', courseId)
    //   .single()

    throw new Error('Database progress service not implemented yet')
  }

  async updateUserCourseProgress(progress: Partial<UserProgress> & { userId: string; courseId: string }): Promise<void> {
    // TODO: Implement Supabase upsert
    throw new Error('Database progress service not implemented yet')
  }

  async getUserLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | null> {
    // TODO: Implement Supabase query
    throw new Error('Database progress service not implemented yet')
  }

  async updateLessonProgress(progress: Partial<LessonProgress> & { userId: string; lessonId: string }): Promise<void> {
    // TODO: Implement Supabase upsert
    throw new Error('Database progress service not implemented yet')
  }

  async markLessonComplete(userId: string, lessonId: string): Promise<void> {
    // TODO: Implement Supabase update
    throw new Error('Database progress service not implemented yet')
  }

  async saveQuizAttempt(userId: string, quizId: string, result: QuizResult): Promise<void> {
    // TODO: Implement Supabase insert for quiz_attempts and quiz_user_answers
    throw new Error('Database progress service not implemented yet')
  }

  async getUserQuizAttempts(userId: string, quizId: string): Promise<QuizResult[]> {
    // TODO: Implement Supabase query with joins
    throw new Error('Database progress service not implemented yet')
  }

  async getCourseCompletionStats(courseId: string): Promise<{ totalUsers: number; completionRate: number }> {
    // TODO: Implement Supabase aggregation query
    throw new Error('Database progress service not implemented yet')
  }
}

// Factory function to create the appropriate service
function createProgressService(): ProgressServiceInterface {
  if (USE_DATABASE) {
    return new DatabaseProgressService()
  }
  return new LocalStorageProgressService()
}

// Export singleton instance
export const progressService = createProgressService()

// Export service classes for testing
export { LocalStorageProgressService, DatabaseProgressService }