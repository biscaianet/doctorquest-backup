export interface MedicalImage {
  id: string
  title: string
  description: string
  imageUrl: string
  category: 'ecg' | 'xray' | 'ct' | 'mri' | 'pathology' | 'dermatology'
  difficulty: 'easy' | 'medium' | 'hard'
  annotations: ImageAnnotation[]
  metadata: ImageMetadata
}

export interface ImageAnnotation {
  id: string
  x: number
  y: number
  width: number
  height: number
  label: string
  description: string
  isPathological: boolean
  category: string
  points: number
}

export interface ImageMetadata {
  patientAge?: number
  patientGender?: 'M' | 'F'
  clinicalHistory?: string
  technique?: string
  findings: string[]
  diagnosis: string
  learningPoints: string[]
}

export interface GameSession {
  id: string
  userId: string
  imageId: string
  startTime: Date
  endTime?: Date
  score: number
  foundAnnotations: string[]
  totalAnnotations: number
  timeSpent: number
  hintsUsed: number
  difficulty: 'easy' | 'medium' | 'hard'
}

export interface GameProgress {
  totalGamesPlayed: number
  totalScore: number
  averageScore: number
  correctIdentifications: number
  totalIdentifications: number
  accuracy: number
  categoriesCompleted: Record<string, number>
  difficultyProgress: Record<'easy' | 'medium' | 'hard', number>
}

export interface Hint {
  id: string
  type: 'location' | 'description' | 'category'
  content: string
  cost: number
  unlocked: boolean
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: 'game' | 'quiz' | 'course' | 'general'
  requirements: AchievementRequirement[]
  points: number
  isUnlocked: boolean
  unlockedAt?: Date
}

export interface AchievementRequirement {
  type: 'games_played' | 'accuracy' | 'category_mastery' | 'streak' | 'speed'
  target: number
  current: number
}