export interface UploadFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  uploadedAt: Date
  uploadedBy: string
  category: 'video' | 'pdf' | 'image' | 'audio' | 'document'
  metadata?: FileMetadata
}

export interface FileMetadata {
  duration?: number // para vídeos/áudios em segundos
  dimensions?: { width: number; height: number } // para imagens/vídeos
  pages?: number // para PDFs
  description?: string
  tags?: string[]
  courseId?: string
  moduleId?: string
  lessonId?: string
}

export interface UploadProgress {
  fileId: string
  progress: number
  status: 'uploading' | 'processing' | 'completed' | 'error'
  error?: string
}

export interface FileUploadConfig {
  maxFileSize: number // em bytes
  allowedTypes: string[]
  allowedExtensions: string[]
  maxFiles: number
  destination: 'courses' | 'profile' | 'games' | 'general'
}

export interface FilePreview {
  id: string
  file: File
  preview: string
  type: 'image' | 'video' | 'pdf' | 'other'
  error?: string
}

export const DEFAULT_UPLOAD_CONFIGS: Record<string, FileUploadConfig> = {
  video: {
    maxFileSize: 500 * 1024 * 1024, // 500MB
    allowedTypes: ['video/mp4', 'video/avi', 'video/mov', 'video/wmv'],
    allowedExtensions: ['.mp4', '.avi', '.mov', '.wmv'],
    maxFiles: 5,
    destination: 'courses'
  },
  pdf: {
    maxFileSize: 50 * 1024 * 1024, // 50MB
    allowedTypes: ['application/pdf'],
    allowedExtensions: ['.pdf'],
    maxFiles: 10,
    destination: 'courses'
  },
  image: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    maxFiles: 20,
    destination: 'general'
  },
  audio: {
    maxFileSize: 100 * 1024 * 1024, // 100MB
    allowedTypes: ['audio/mp3', 'audio/wav', 'audio/ogg'],
    allowedExtensions: ['.mp3', '.wav', '.ogg'],
    maxFiles: 5,
    destination: 'courses'
  },
  document: {
    maxFileSize: 25 * 1024 * 1024, // 25MB
    allowedTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    allowedExtensions: ['.pdf', '.doc', '.docx'],
    maxFiles: 15,
    destination: 'courses'
  }
}