// Course Service - Abstract layer for course data access
// Currently uses static data, but ready for Supabase migration

import { Course, CourseModule, Lesson, Quiz, QuizResult } from '@/types/course'
import { DatabaseCourse, CourseWithModules } from '@/types/database'
import { ecgCourse } from '@/data/ecg-course'

// Configuration flag for data source
const USE_DATABASE = process.env.NEXT_PUBLIC_USE_DATABASE === 'true'

export interface CourseServiceInterface {
  getAllCourses(): Promise<Course[]>
  getCourseById(id: string): Promise<Course | null>
  getCourseBySlug(slug: string): Promise<Course | null>
  getCourseModules(courseId: string): Promise<CourseModule[]>
  getModuleLessons(moduleId: string): Promise<Lesson[]>
  getLessonById(lessonId: string): Promise<Lesson | null>
  searchCourses(query: string): Promise<Course[]>
}

class StaticCourseService implements CourseServiceInterface {
  private courses: Course[] = [ecgCourse]

  async getAllCourses(): Promise<Course[]> {
    return Promise.resolve(this.courses)
  }

  async getCourseById(id: string): Promise<Course | null> {
    const course = this.courses.find(c => c.id === id)
    return Promise.resolve(course || null)
  }

  async getCourseBySlug(slug: string): Promise<Course | null> {
    const course = this.courses.find(c => c.id === slug || c.title.toLowerCase().includes(slug))
    return Promise.resolve(course || null)
  }

  async getCourseModules(courseId: string): Promise<CourseModule[]> {
    const course = await this.getCourseById(courseId)
    return Promise.resolve(course?.modules || [])
  }

  async getModuleLessons(moduleId: string): Promise<Lesson[]> {
    for (const course of this.courses) {
      const courseModule = course.modules.find(m => m.id === moduleId)
      if (courseModule) {
        return Promise.resolve(courseModule.lessons)
      }
    }
    return Promise.resolve([])
  }

  async getLessonById(lessonId: string): Promise<Lesson | null> {
    for (const course of this.courses) {
      for (const courseModule of course.modules) {
        const lesson = courseModule.lessons.find(l => l.id === lessonId)
        if (lesson) {
          return Promise.resolve(lesson)
        }
      }
    }
    return Promise.resolve(null)
  }

  async searchCourses(query: string): Promise<Course[]> {
    const lowerQuery = query.toLowerCase()
    const filtered = this.courses.filter(course =>
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.instructor.toLowerCase().includes(lowerQuery)
    )
    return Promise.resolve(filtered)
  }
}

class DatabaseCourseService implements CourseServiceInterface {
  // This will be implemented when migrating to Supabase
  // For now, it's a placeholder that mirrors the static service

  async getAllCourses(): Promise<Course[]> {
    // TODO: Implement Supabase query
    // const { data, error } = await supabase
    //   .from('courses')
    //   .select(`
    //     *,
    //     modules(
    //       *,
    //       lessons(
    //         *,
    //         materials(*),
    //         quizzes(
    //           *,
    //           questions(
    //             *,
    //             answers(*)
    //           )
    //         )
    //       )
    //     )
    //   `)
    //   .eq('is_active', true)

    throw new Error('Database service not implemented yet')
  }

  async getCourseById(id: string): Promise<Course | null> {
    // TODO: Implement Supabase query
    throw new Error('Database service not implemented yet')
  }

  async getCourseBySlug(slug: string): Promise<Course | null> {
    // TODO: Implement Supabase query
    throw new Error('Database service not implemented yet')
  }

  async getCourseModules(courseId: string): Promise<CourseModule[]> {
    // TODO: Implement Supabase query
    throw new Error('Database service not implemented yet')
  }

  async getModuleLessons(moduleId: string): Promise<Lesson[]> {
    // TODO: Implement Supabase query
    throw new Error('Database service not implemented yet')
  }

  async getLessonById(lessonId: string): Promise<Lesson | null> {
    // TODO: Implement Supabase query
    throw new Error('Database service not implemented yet')
  }

  async searchCourses(query: string): Promise<Course[]> {
    // TODO: Implement Supabase query with full-text search
    throw new Error('Database service not implemented yet')
  }
}

// Factory function to create the appropriate service
function createCourseService(): CourseServiceInterface {
  if (USE_DATABASE) {
    return new DatabaseCourseService()
  }
  return new StaticCourseService()
}

// Export singleton instance
export const courseService = createCourseService()

// Export service classes for testing
export { StaticCourseService, DatabaseCourseService }