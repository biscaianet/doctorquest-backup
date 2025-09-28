// Database types for Supabase migration
// This file defines the structure for future database tables

export interface DatabaseCourse {
  id: string
  title: string
  description: string
  instructor: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  thumbnail_url?: string
  logo_url?: string
  price: number
  is_active: boolean
  created_at: string
  updated_at: string
  // SEO and metadata
  meta_title?: string
  meta_description?: string
  slug: string
}

export interface DatabaseModule {
  id: string
  course_id: string
  title: string
  description?: string
  order_index: number
  duration?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface DatabaseLesson {
  id: string
  module_id: string
  title: string
  description?: string
  type: 'video' | 'material' | 'quiz'
  order_index: number
  duration?: string
  is_active: boolean
  created_at: string
  updated_at: string
  // Content specific fields
  video_url?: string
  video_provider?: 'youtube' | 'vimeo' | 'local'
  content_description?: string
}

export interface DatabaseMaterial {
  id: string
  lesson_id: string
  title: string
  description?: string
  file_url: string
  file_type: string
  file_size: number
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface DatabaseQuiz {
  id: string
  lesson_id: string
  title: string
  description?: string
  time_limit?: number
  passing_score?: number
  max_attempts?: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface DatabaseQuestion {
  id: string
  quiz_id: string
  question_text: string
  question_type: 'multiple_choice' | 'true_false' | 'essay'
  order_index: number
  points: number
  explanation?: string
  image_url?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface DatabaseAnswer {
  id: string
  question_id: string
  answer_text: string
  is_correct: boolean
  order_index: number
  explanation?: string
  created_at: string
  updated_at: string
}

// User progress tracking
export interface DatabaseUserProgress {
  id: string
  user_id: string
  course_id: string
  current_lesson_id?: string
  completion_percentage: number
  started_at: string
  completed_at?: string
  last_accessed_at: string
  created_at: string
  updated_at: string
}

export interface DatabaseLessonProgress {
  id: string
  user_id: string
  lesson_id: string
  is_completed: boolean
  completion_percentage: number
  time_spent_minutes?: number
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface DatabaseQuizAttempt {
  id: string
  user_id: string
  quiz_id: string
  score: number
  max_score: number
  percentage: number
  time_taken_minutes?: number
  is_passed: boolean
  started_at: string
  completed_at: string
  created_at: string
  updated_at: string
}

export interface DatabaseQuizAnswer {
  id: string
  attempt_id: string
  question_id: string
  answer_id?: string
  answer_text?: string
  is_correct: boolean
  points_earned: number
  created_at: string
}

// Enrollment and access control
export interface DatabaseEnrollment {
  id: string
  user_id: string
  course_id: string
  enrollment_date: string
  access_until?: string
  is_active: boolean
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded'
  created_at: string
  updated_at: string
}

// Analytics and statistics
export interface DatabaseCourseAnalytics {
  id: string
  course_id: string
  total_enrollments: number
  active_enrollments: number
  completion_rate: number
  average_rating: number
  total_reviews: number
  last_calculated_at: string
  created_at: string
  updated_at: string
}

// Views for joined data (for easier querying)
export interface CourseWithModules extends DatabaseCourse {
  modules: ModuleWithLessons[]
}

export interface ModuleWithLessons extends DatabaseModule {
  lessons: LessonWithContent[]
}

export interface LessonWithContent extends DatabaseLesson {
  materials?: DatabaseMaterial[]
  quiz?: QuizWithQuestions
}

export interface QuizWithQuestions extends DatabaseQuiz {
  questions: QuestionWithAnswers[]
}

export interface QuestionWithAnswers extends DatabaseQuestion {
  answers: DatabaseAnswer[]
}

// Migration mapping types
export interface MigrationMapping {
  staticId: string
  databaseId: string
  entityType: 'course' | 'module' | 'lesson' | 'quiz' | 'question' | 'answer'
  migrated_at: string
}