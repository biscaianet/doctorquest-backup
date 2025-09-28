export interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  instructor: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  modules: CourseModule[]
  createdAt: Date
  updatedAt: Date
  isPublished: boolean
}

export interface CourseModule {
  id: string
  courseId: string
  title: string
  description?: string
  order: number
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  moduleId: string
  title: string
  description?: string
  type: 'video' | 'material' | 'quiz'
  order: number
  content?: LessonContent
  duration?: string
  isCompleted?: boolean
}

export interface LessonContent {
  videoUrl?: string
  videoProvider?: 'youtube' | 'vimeo' | 'local'
  materials?: CourseMaterial[]
  quiz?: Quiz
  description?: string
}

export interface CourseMaterial {
  id: string
  title: string
  description?: string
  fileUrl: string
  fileType: 'pdf' | 'doc' | 'image' | 'other'
  fileSize: number
}

export interface Quiz {
  id: string
  title: string
  description?: string
  questions: QuizQuestion[]
  passingScore: number
  timeLimit?: number
}

export interface QuizQuestion {
  id: string
  question: string
  type: 'multiple_choice' | 'true_false' | 'text' | 'image_analysis' | 'drag_drop' | 'ecg_analysis'
  options?: string[]
  correctAnswer: string | number | string[]
  explanation?: string
  points: number
  imageUrl?: string
  imageAreas?: ImageArea[]
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface ImageArea {
  id: string
  x: number
  y: number
  width: number
  height: number
  label: string
  isCorrect: boolean
}

export interface QuizResult {
  quizId: string
  userId: string
  score: number
  totalQuestions: number
  correctAnswers: number
  answers: UserAnswer[]
  completedAt: Date
  timeSpent: number
}

export interface UserAnswer {
  questionId: string
  answer: string | number | string[]
  isCorrect: boolean
  timeSpent: number
}

export interface UserProgress {
  userId: string
  courseId: string
  moduleId: string
  lessonId: string
  isCompleted: boolean
  completedAt?: Date
  score?: number
}

export interface CourseEnrollment {
  userId: string
  courseId: string
  enrolledAt: Date
  progress: number
  completedAt?: Date
  certificateUrl?: string
}