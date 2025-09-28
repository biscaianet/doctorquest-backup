// User Management Types
export interface User {
  id: string
  email: string
  name: string
  avatar_url?: string
  created_at: string
  updated_at: string
  subscription_status: SubscriptionStatus
  subscription_expires_at?: string
  role: UserRole
  profile: UserProfile
}

export interface UserProfile {
  specialty?: MedicalSpecialty
  registration_number?: string
  institution?: string
  experience_level: ExperienceLevel
  preferences: UserPreferences
}

export interface UserPreferences {
  language: string
  timezone: string
  notifications: NotificationSettings
  theme: 'light' | 'dark' | 'system'
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  course_updates: boolean
  achievement_unlocks: boolean
  quiz_reminders: boolean
}

export type UserRole = 'student' | 'admin' | 'instructor'
export type SubscriptionStatus = 'active' | 'inactive' | 'trial' | 'expired'
export type ExperienceLevel = 'medical_student' | 'resident' | 'specialist' | 'attending'

// Course Management Types
export interface Course {
  id: string
  title: string
  description: string
  thumbnail_url: string
  specialty: MedicalSpecialty
  difficulty_level: DifficultyLevel
  duration_hours: number
  total_modules: number
  instructor_id: string
  instructor: Instructor
  created_at: string
  updated_at: string
  is_published: boolean
  enrollment_count: number
  rating: number
  modules: CourseModule[]
  tags: string[]
}

export interface CourseModule {
  id: string
  course_id: string
  title: string
  description: string
  order_index: number
  duration_minutes: number
  video_url?: string
  pdf_materials: PDFMaterial[]
  quiz: Quiz
  is_free: boolean
  created_at: string
  updated_at: string
}

export interface PDFMaterial {
  id: string
  title: string
  file_url: string
  file_size: number
  created_at: string
}

export interface Instructor {
  id: string
  name: string
  avatar_url?: string
  bio: string
  specialty: MedicalSpecialty
  credentials: string
  rating: number
}

export type MedicalSpecialty =
  | 'cardiology'
  | 'pulmonology'
  | 'neurology'
  | 'gastroenterology'
  | 'endocrinology'
  | 'nephrology'
  | 'oncology'
  | 'psychiatry'
  | 'dermatology'
  | 'orthopedics'
  | 'pediatrics'
  | 'surgery'
  | 'emergency'
  | 'radiology'
  | 'pathology'
  | 'anesthesiology'
  | 'intensive_care'
  | 'primary_care'
  | 'internal_medicine'

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'

// Quiz and Gamification Types
export interface Quiz {
  id: string
  module_id?: string
  title: string
  description: string
  questions: QuizQuestion[]
  time_limit_minutes?: number
  passing_score: number
  attempts_allowed: number
  randomize_questions: boolean
  randomize_options: boolean
  created_at: string
  updated_at: string
}

export interface QuizQuestion {
  id: string
  quiz_id: string
  type: QuestionType
  question_text: string
  explanation: string
  image_url?: string
  options: QuestionOption[]
  correct_answer_ids: string[]
  points: number
  order_index: number
  category: string
  difficulty: DifficultyLevel
}

export interface QuestionOption {
  id: string
  text: string
  is_correct: boolean
  explanation?: string
}

export type QuestionType =
  | 'multiple_choice'
  | 'true_false'
  | 'multiple_select'
  | 'image_analysis'
  | 'case_study'

// Game and Image Analysis Types
export interface MedicalImageGame {
  id: string
  title: string
  description: string
  specialty: MedicalSpecialty
  images: MedicalImage[]
  difficulty_level: DifficultyLevel
  points_reward: number
  time_limit_seconds: number
  created_at: string
  is_active: boolean
}

export interface MedicalImage {
  id: string
  game_id: string
  image_url: string
  case_description: string
  findings: ImageFinding[]
  differential_diagnosis: string[]
  correct_diagnosis: string
  learning_points: string[]
}

export interface ImageFinding {
  id: string
  description: string
  location: ImageLocation
  significance: 'normal' | 'abnormal' | 'suspicious'
}

export interface ImageLocation {
  x: number
  y: number
  width: number
  height: number
}

// Progress and Achievement Types
export interface UserProgress {
  user_id: string
  course_id: string
  module_id: string
  completion_percentage: number
  quiz_score?: number
  quiz_attempts: number
  time_spent_minutes: number
  completed_at?: string
  last_accessed_at: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: AchievementCategory
  points: number
  requirements: AchievementRequirement[]
  rarity: AchievementRarity
}

export interface UserAchievement {
  user_id: string
  achievement_id: string
  unlocked_at: string
  progress: number
}

export type AchievementCategory =
  | 'course_completion'
  | 'quiz_mastery'
  | 'streak'
  | 'specialty_expert'
  | 'community'
  | 'learning_time'

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary'

export interface AchievementRequirement {
  type: string
  value: number
  description: string
}

// Subscription and Payment Types
export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  price_monthly: number
  price_yearly: number
  features: string[]
  max_courses: number
  is_popular: boolean
  trial_days: number
}

export interface UserSubscription {
  user_id: string
  plan_id: string
  status: SubscriptionStatus
  current_period_start: string
  current_period_end: string
  cancel_at_period_end: boolean
  stripe_subscription_id?: string
}

// API Response Types
export interface APIResponse<T> {
  data: T
  message?: string
  error?: string
  pagination?: PaginationInfo
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// Form and UI Types
export interface FormError {
  field: string
  message: string
}

export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
}

export interface LoadingState {
  isLoading: boolean
  error?: string
}