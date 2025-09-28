import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/lib/supabase/types'

type Course = Database['public']['Tables']['courses']['Row']
type CourseModule = Database['public']['Tables']['course_modules']['Row']
type UserProgress = Database['public']['Tables']['user_progress']['Row']
type CourseEnrollment = Database['public']['Tables']['course_enrollments']['Row']

interface CourseWithDetails extends Course {
  instructor: {
    id: string
    name: string
    bio: string
    specialty: string
    credentials: string
    rating: number
  }
  modules: CourseModule[]
  total_modules: number
  user_progress?: UserProgress[]
  is_enrolled?: boolean
}

class CourseService {
  private supabase = createClient()

  async getPublishedCourses(filters?: {
    specialty?: string
    difficulty?: string
    limit?: number
    offset?: number
  }) {
    try {
      let query = this.supabase
        .from('courses')
        .select(`
          *,
          instructors (
            id,
            user_id,
            bio,
            specialty,
            credentials,
            rating,
            users (name)
          )
        `)
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      // Apply filters
      if (filters?.specialty) {
        query = query.eq('specialty', filters.specialty)
      }

      if (filters?.difficulty) {
        query = query.eq('difficulty_level', filters.difficulty)
      }

      if (filters?.limit) {
        query = query.limit(filters.limit)
      }

      if (filters?.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
      }

      const { data, error } = await query

      if (error) {
        console.error('Error fetching courses:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getPublishedCourses:', error)
      return []
    }
  }

  async getCourseById(courseId: string, userId?: string) {
    try {
      const { data: courseData, error: courseError } = await this.supabase
        .from('courses')
        .select(`
          *,
          instructors (
            id,
            user_id,
            bio,
            specialty,
            credentials,
            rating,
            users (name)
          ),
          course_modules (
            *,
            pdf_materials (*),
            quizzes (*)
          )
        `)
        .eq('id', courseId)
        .single()

      if (courseError || !courseData) {
        console.error('Error fetching course:', courseError)
        return null
      }

      let userProgress = null
      let isEnrolled = false

      // Get user-specific data if userId provided
      if (userId) {
        const [progressResult, enrollmentResult] = await Promise.all([
          this.supabase
            .from('user_progress')
            .select('*')
            .eq('user_id', userId)
            .eq('course_id', courseId),

          this.supabase
            .from('course_enrollments')
            .select('*')
            .eq('user_id', userId)
            .eq('course_id', courseId)
            .single()
        ])

        userProgress = progressResult.data || []
        isEnrolled = !enrollmentResult.error && !!enrollmentResult.data
      }

      return {
        ...courseData,
        user_progress: userProgress,
        is_enrolled: isEnrolled,
        total_modules: courseData.course_modules?.length || 0
      } as CourseWithDetails
    } catch (error) {
      console.error('Error in getCourseById:', error)
      return null
    }
  }

  async getCourseModules(courseId: string, userId?: string) {
    try {
      const { data, error } = await this.supabase
        .from('course_modules')
        .select(`
          *,
          pdf_materials (*),
          quizzes (*)
        `)
        .eq('course_id', courseId)
        .order('order_index', { ascending: true })

      if (error) {
        console.error('Error fetching course modules:', error)
        return []
      }

      // Add user progress if userId provided
      if (userId && data) {
        const { data: progressData } = await this.supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', userId)
          .eq('course_id', courseId)

        const progressMap = new Map(
          progressData?.map(p => [p.module_id, p]) || []
        )

        return data.map(module => ({
          ...module,
          user_progress: progressMap.get(module.id)
        }))
      }

      return data || []
    } catch (error) {
      console.error('Error in getCourseModules:', error)
      return []
    }
  }

  async enrollInCourse(userId: string, courseId: string) {
    try {
      // Check if already enrolled
      const { data: existingEnrollment } = await this.supabase
        .from('course_enrollments')
        .select('id')
        .eq('user_id', userId)
        .eq('course_id', courseId)
        .single()

      if (existingEnrollment) {
        return { success: true, message: 'Já matriculado neste curso' }
      }

      // Enroll user
      const { error } = await this.supabase
        .from('course_enrollments')
        .insert({
          user_id: userId,
          course_id: courseId,
        })

      if (error) {
        console.error('Error enrolling in course:', error)
        throw error
      }

      // Update enrollment count
      await this.supabase.rpc('increment_enrollment_count', {
        course_id: courseId
      })

      return { success: true, message: 'Matriculado com sucesso!' }
    } catch (error) {
      console.error('Error in enrollInCourse:', error)
      throw error
    }
  }

  async updateModuleProgress(
    userId: string,
    courseId: string,
    moduleId: string,
    completionPercentage: number,
    timeSpentMinutes = 0
  ) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          course_id: courseId,
          module_id: moduleId,
          completion_percentage: completionPercentage,
          time_spent_minutes: timeSpentMinutes,
          last_accessed_at: new Date().toISOString(),
          completed_at: completionPercentage >= 100 ? new Date().toISOString() : null,
        })
        .select()
        .single()

      if (error) {
        console.error('Error updating module progress:', error)
        throw error
      }

      // Update overall course progress
      await this.updateCourseProgress(userId, courseId)

      return data
    } catch (error) {
      console.error('Error in updateModuleProgress:', error)
      throw error
    }
  }

  async updateQuizScore(
    userId: string,
    courseId: string,
    moduleId: string,
    score: number,
    attempts: number
  ) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          course_id: courseId,
          module_id: moduleId,
          quiz_score: score,
          quiz_attempts: attempts,
          last_accessed_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (error) {
        console.error('Error updating quiz score:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in updateQuizScore:', error)
      throw error
    }
  }

  private async updateCourseProgress(userId: string, courseId: string) {
    try {
      // Get all modules for this course
      const { data: modules } = await this.supabase
        .from('course_modules')
        .select('id')
        .eq('course_id', courseId)

      if (!modules || modules.length === 0) return

      // Get user progress for all modules
      const { data: progress } = await this.supabase
        .from('user_progress')
        .select('completion_percentage')
        .eq('user_id', userId)
        .eq('course_id', courseId)

      if (!progress) return

      // Calculate overall progress
      const totalModules = modules.length
      const completedModules = progress.filter(p => p.completion_percentage >= 100).length
      const overallProgress = Math.round((completedModules / totalModules) * 100)

      // Update course enrollment progress
      const { error } = await this.supabase
        .from('course_enrollments')
        .update({
          progress_percentage: overallProgress,
          completed_at: overallProgress >= 100 ? new Date().toISOString() : null,
        })
        .eq('user_id', userId)
        .eq('course_id', courseId)

      if (error) {
        console.error('Error updating course progress:', error)
      }
    } catch (error) {
      console.error('Error in updateCourseProgress:', error)
    }
  }

  async getUserEnrolledCourses(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('course_enrollments')
        .select(`
          *,
          courses (
            *,
            instructors (
              id,
              user_id,
              bio,
              specialty,
              credentials,
              rating,
              users (name)
            )
          )
        `)
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false })

      if (error) {
        console.error('Error fetching enrolled courses:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getUserEnrolledCourses:', error)
      return []
    }
  }

  async searchCourses(query: string, filters?: {
    specialty?: string
    difficulty?: string
    limit?: number
  }) {
    try {
      let dbQuery = this.supabase
        .from('courses')
        .select(`
          *,
          instructors (
            id,
            user_id,
            bio,
            specialty,
            credentials,
            rating,
            users (name)
          )
        `)
        .eq('is_published', true)
        .ilike('title', `%${query}%`)

      if (filters?.specialty) {
        dbQuery = dbQuery.eq('specialty', filters.specialty)
      }

      if (filters?.difficulty) {
        dbQuery = dbQuery.eq('difficulty_level', filters.difficulty)
      }

      if (filters?.limit) {
        dbQuery = dbQuery.limit(filters.limit)
      }

      const { data, error } = await dbQuery

      if (error) {
        console.error('Error searching courses:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in searchCourses:', error)
      return []
    }
  }

  async getFeaturedCourses(limit = 6) {
    try {
      const { data, error } = await this.supabase
        .from('courses')
        .select(`
          *,
          instructors (
            id,
            user_id,
            bio,
            specialty,
            credentials,
            rating,
            users (name)
          )
        `)
        .eq('is_published', true)
        .order('rating', { ascending: false })
        .order('enrollment_count', { ascending: false })
        .limit(limit)

      if (error) {
        console.error('Error fetching featured courses:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getFeaturedCourses:', error)
      return []
    }
  }

  async getCoursesBySpecialty(specialty: string, limit = 12) {
    try {
      const { data, error } = await this.supabase
        .from('courses')
        .select(`
          *,
          instructors (
            id,
            user_id,
            bio,
            specialty,
            credentials,
            rating,
            users (name)
          )
        `)
        .eq('specialty', specialty)
        .eq('is_published', true)
        .order('rating', { ascending: false })
        .limit(limit)

      if (error) {
        console.error('Error fetching courses by specialty:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in getCoursesBySpecialty:', error)
      return []
    }
  }
}

export const courseService = new CourseService()