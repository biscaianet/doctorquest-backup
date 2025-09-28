export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          avatar_url: string | null
          created_at: string
          updated_at: string
          subscription_status: 'active' | 'inactive' | 'trial' | 'expired'
          subscription_expires_at: string | null
          role: 'student' | 'admin' | 'instructor'
        }
        Insert: {
          id: string
          email: string
          name: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          subscription_status?: 'active' | 'inactive' | 'trial' | 'expired'
          subscription_expires_at?: string | null
          role?: 'student' | 'admin' | 'instructor'
        }
        Update: {
          id?: string
          email?: string
          name?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          subscription_status?: 'active' | 'inactive' | 'trial' | 'expired'
          subscription_expires_at?: string | null
          role?: 'student' | 'admin' | 'instructor'
        }
      }
      user_profiles: {
        Row: {
          user_id: string
          specialty: string | null
          registration_number: string | null
          institution: string | null
          experience_level: 'medical_student' | 'resident' | 'specialist' | 'attending'
          language: string
          timezone: string
          theme: 'light' | 'dark' | 'system'
          notifications_email: boolean
          notifications_push: boolean
          notifications_course_updates: boolean
          notifications_achievement_unlocks: boolean
          notifications_quiz_reminders: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          specialty?: string | null
          registration_number?: string | null
          institution?: string | null
          experience_level: 'medical_student' | 'resident' | 'specialist' | 'attending'
          language?: string
          timezone?: string
          theme?: 'light' | 'dark' | 'system'
          notifications_email?: boolean
          notifications_push?: boolean
          notifications_course_updates?: boolean
          notifications_achievement_unlocks?: boolean
          notifications_quiz_reminders?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          specialty?: string | null
          registration_number?: string | null
          institution?: string | null
          experience_level?: 'medical_student' | 'resident' | 'specialist' | 'attending'
          language?: string
          timezone?: string
          theme?: 'light' | 'dark' | 'system'
          notifications_email?: boolean
          notifications_push?: boolean
          notifications_course_updates?: boolean
          notifications_achievement_unlocks?: boolean
          notifications_quiz_reminders?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      courses: {
        Row: {
          id: string
          title: string
          description: string
          thumbnail_url: string | null
          specialty: string
          difficulty_level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          duration_hours: number
          instructor_id: string
          created_at: string
          updated_at: string
          is_published: boolean
          enrollment_count: number
          rating: number
          tags: string[]
        }
        Insert: {
          id?: string
          title: string
          description: string
          thumbnail_url?: string | null
          specialty: string
          difficulty_level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          duration_hours: number
          instructor_id: string
          created_at?: string
          updated_at?: string
          is_published?: boolean
          enrollment_count?: number
          rating?: number
          tags?: string[]
        }
        Update: {
          id?: string
          title?: string
          description?: string
          thumbnail_url?: string | null
          specialty?: string
          difficulty_level?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          duration_hours?: number
          instructor_id?: string
          created_at?: string
          updated_at?: string
          is_published?: boolean
          enrollment_count?: number
          rating?: number
          tags?: string[]
        }
      }
      course_modules: {
        Row: {
          id: string
          course_id: string
          title: string
          description: string
          order_index: number
          duration_minutes: number
          video_url: string | null
          is_free: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          course_id: string
          title: string
          description: string
          order_index: number
          duration_minutes: number
          video_url?: string | null
          is_free?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          title?: string
          description?: string
          order_index?: number
          duration_minutes?: number
          video_url?: string | null
          is_free?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      quizzes: {
        Row: {
          id: string
          module_id: string | null
          title: string
          description: string
          time_limit_minutes: number | null
          passing_score: number
          attempts_allowed: number
          randomize_questions: boolean
          randomize_options: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          module_id?: string | null
          title: string
          description: string
          time_limit_minutes?: number | null
          passing_score: number
          attempts_allowed?: number
          randomize_questions?: boolean
          randomize_options?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          module_id?: string | null
          title?: string
          description?: string
          time_limit_minutes?: number | null
          passing_score?: number
          attempts_allowed?: number
          randomize_questions?: boolean
          randomize_options?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      quiz_questions: {
        Row: {
          id: string
          quiz_id: string
          type: 'multiple_choice' | 'true_false' | 'multiple_select' | 'image_analysis' | 'case_study'
          question_text: string
          explanation: string
          image_url: string | null
          correct_answer_ids: string[]
          points: number
          order_index: number
          category: string
          difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          quiz_id: string
          type: 'multiple_choice' | 'true_false' | 'multiple_select' | 'image_analysis' | 'case_study'
          question_text: string
          explanation: string
          image_url?: string | null
          correct_answer_ids: string[]
          points: number
          order_index: number
          category: string
          difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          quiz_id?: string
          type?: 'multiple_choice' | 'true_false' | 'multiple_select' | 'image_analysis' | 'case_study'
          question_text?: string
          explanation?: string
          image_url?: string | null
          correct_answer_ids?: string[]
          points?: number
          order_index?: number
          category?: string
          difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          created_at?: string
          updated_at?: string
        }
      }
      question_options: {
        Row: {
          id: string
          question_id: string
          text: string
          is_correct: boolean
          explanation: string | null
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          question_id: string
          text: string
          is_correct: boolean
          explanation?: string | null
          order_index: number
          created_at?: string
        }
        Update: {
          id?: string
          question_id?: string
          text?: string
          is_correct?: boolean
          explanation?: string | null
          order_index?: number
          created_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          course_id: string
          module_id: string
          completion_percentage: number
          quiz_score: number | null
          quiz_attempts: number
          time_spent_minutes: number
          completed_at: string | null
          last_accessed_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          module_id: string
          completion_percentage?: number
          quiz_score?: number | null
          quiz_attempts?: number
          time_spent_minutes?: number
          completed_at?: string | null
          last_accessed_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          module_id?: string
          completion_percentage?: number
          quiz_score?: number | null
          quiz_attempts?: number
          time_spent_minutes?: number
          completed_at?: string | null
          last_accessed_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          title: string
          description: string
          icon: string
          category: string
          points: number
          rarity: 'common' | 'rare' | 'epic' | 'legendary'
          requirements: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          icon: string
          category: string
          points: number
          rarity: 'common' | 'rare' | 'epic' | 'legendary'
          requirements: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          icon?: string
          category?: string
          points?: number
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          requirements?: Json
          created_at?: string
          updated_at?: string
        }
      }
      user_achievements: {
        Row: {
          id: string
          user_id: string
          achievement_id: string
          unlocked_at: string
          progress: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          achievement_id: string
          unlocked_at?: string
          progress?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          achievement_id?: string
          unlocked_at?: string
          progress?: number
          created_at?: string
        }
      }
      medical_image_games: {
        Row: {
          id: string
          title: string
          description: string
          specialty: string
          difficulty_level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          points_reward: number
          time_limit_seconds: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          specialty: string
          difficulty_level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          points_reward: number
          time_limit_seconds: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          specialty?: string
          difficulty_level?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
          points_reward?: number
          time_limit_seconds?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      course_enrollments: {
        Row: {
          id: string
          user_id: string
          course_id: string
          enrolled_at: string
          status: 'active' | 'completed' | 'cancelled'
          progress: number
          certificate_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          enrolled_at?: string
          status?: 'active' | 'completed' | 'cancelled'
          progress?: number
          certificate_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          enrolled_at?: string
          status?: 'active' | 'completed' | 'cancelled'
          progress?: number
          certificate_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_subscriptions: {
        Row: {
          id: string
          user_id: string
          status: 'active' | 'cancelled' | 'expired' | 'trial'
          plan_type: 'basic' | 'premium' | 'pro'
          started_at: string
          expires_at: string | null
          cancelled_at: string | null
          current_period_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          status: 'active' | 'cancelled' | 'expired' | 'trial'
          plan_type: 'basic' | 'premium' | 'pro'
          started_at: string
          expires_at?: string | null
          cancelled_at?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          status?: 'active' | 'cancelled' | 'expired' | 'trial'
          plan_type?: 'basic' | 'premium' | 'pro'
          started_at?: string
          expires_at?: string | null
          cancelled_at?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}