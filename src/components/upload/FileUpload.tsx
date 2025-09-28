'use client'

import { useState, useRef, useCallback } from 'react'
import { UploadFile, FileUploadConfig, FilePreview, UploadProgress, DEFAULT_UPLOAD_CONFIGS } from '@/types/upload'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui'
import {
  Upload,
  File,
  Image,
  Video,
  FileText,
  Music,
  X,
  Check,
  AlertCircle,
  Download,
  Eye,
  Trash2
} from 'lucide-react'

interface FileUploadProps {
  config?: FileUploadConfig
  onUploadComplete?: (files: UploadFile[]) => void
  onFilesChange?: (files: FilePreview[]) => void
  uploadType?: 'video' | 'pdf' | 'image' | 'audio' | 'document'
  multiple?: boolean
  className?: string
}

export function FileUpload({
  config,
  onUploadComplete,
  onFilesChange,
  uploadType = 'document',
  multiple = true,
  className = ''
}: FileUploadProps) {
  const [files, setFiles] = useState<FilePreview[]>([])
  const [uploadProgress, setUploadProgress] = useState<Record<string, UploadProgress>>({})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const uploadConfig = config || DEFAULT_UPLOAD_CONFIGS[uploadType]

  const generateFileId = () => Math.random().toString(36).substr(2, 9)

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getFileType = (file: File): 'image' | 'video' | 'pdf' | 'other' => {
    if (file.type.startsWith('image/')) return 'image'
    if (file.type.startsWith('video/')) return 'video'
    if (file.type === 'application/pdf') return 'pdf'
    return 'other'
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="h-8 w-8 text-blue-600" />
    if (fileType.startsWith('video/')) return <Video className="h-8 w-8 text-purple-600" />
    if (fileType === 'application/pdf') return <FileText className="h-8 w-8 text-red-600" />
    if (fileType.startsWith('audio/')) return <Music className="h-8 w-8 text-green-600" />
    return <File className="h-8 w-8 text-gray-600" />
  }

  const validateFile = (file: File): string | null => {
    if (file.size > uploadConfig.maxFileSize) {
      return `Arquivo muito grande. Máximo: ${formatFileSize(uploadConfig.maxFileSize)}`
    }

    if (!uploadConfig.allowedTypes.includes(file.type)) {
      return `Tipo de arquivo não permitido. Permitidos: ${uploadConfig.allowedExtensions.join(', ')}`
    }

    const extension = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!uploadConfig.allowedExtensions.includes(extension)) {
      return `Extensão não permitida. Permitidas: ${uploadConfig.allowedExtensions.join(', ')}`
    }

    return null
  }

  const createFilePreview = useCallback(async (file: File): Promise<FilePreview> => {
    const id = generateFileId()
    const fileType = getFileType(file)
    let preview = ''
    let error: string | null = null

    error = validateFile(file)

    if (!error && fileType === 'image') {
      preview = URL.createObjectURL(file)
    } else if (!error && fileType === 'video') {
      preview = URL.createObjectURL(file)
    }

    return {
      id,
      file,
      preview,
      type: fileType,
      error: error || undefined
    }
  }, [uploadConfig])

  const handleFileSelect = useCallback(async (selectedFiles: FileList) => {
    const fileArray = Array.from(selectedFiles)

    if (files.length + fileArray.length > uploadConfig.maxFiles) {
      alert(`Máximo de ${uploadConfig.maxFiles} arquivos permitidos`)
      return
    }

    const newFilePreviews = await Promise.all(
      fileArray.map(file => createFilePreview(file))
    )

    const updatedFiles = multiple ? [...files, ...newFilePreviews] : newFilePreviews
    setFiles(updatedFiles)
    onFilesChange?.(updatedFiles)
  }, [files, uploadConfig.maxFiles, multiple, createFilePreview, onFilesChange])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const droppedFiles = e.dataTransfer.files
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles)
    }
  }, [handleFileSelect])

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter(f => f.id !== fileId)
    setFiles(updatedFiles)
    onFilesChange?.(updatedFiles)

    // Limpar URL de preview se existir
    const fileToRemove = files.find(f => f.id === fileId)
    if (fileToRemove?.preview) {
      URL.revokeObjectURL(fileToRemove.preview)
    }
  }

  const simulateUpload = async (filePreview: FilePreview): Promise<UploadFile> => {
    const fileId = filePreview.id

    // Simular progresso de upload
    setUploadProgress(prev => ({
      ...prev,
      [fileId]: { fileId, progress: 0, status: 'uploading' }
    }))

    // Simular upload com progresso
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 100))
      setUploadProgress(prev => ({
        ...prev,
        [fileId]: { fileId, progress, status: 'uploading' }
      }))
    }

    // Simular processamento
    setUploadProgress(prev => ({
      ...prev,
      [fileId]: { fileId, progress: 100, status: 'processing' }
    }))

    await new Promise(resolve => setTimeout(resolve, 500))

    // Completar upload
    setUploadProgress(prev => ({
      ...prev,
      [fileId]: { fileId, progress: 100, status: 'completed' }
    }))

    // Simular resultado do upload
    return {
      id: fileId,
      name: filePreview.file.name,
      size: filePreview.file.size,
      type: filePreview.file.type,
      url: filePreview.preview || `/uploads/${filePreview.file.name}`,
      uploadedAt: new Date(),
      uploadedBy: 'user-123',
      category: filePreview.type === 'image' ? 'image' :
                filePreview.type === 'video' ? 'video' :
                filePreview.type === 'pdf' ? 'pdf' : 'document',
      metadata: {
        description: '',
        tags: [],
        ...(filePreview.type === 'image' && { dimensions: { width: 0, height: 0 } }),
        ...(filePreview.type === 'pdf' && { pages: 1 })
      }
    }
  }

  const uploadFiles = async () => {
    const validFiles = files.filter(f => !f.error)
    if (validFiles.length === 0) return

    setIsUploading(true)

    try {
      const uploadedFiles = await Promise.all(
        validFiles.map(file => simulateUpload(file))
      )

      onUploadComplete?.(uploadedFiles)
      setFiles([])
      setUploadProgress({})
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Área de upload */}
      <Card
        className="border-2 border-dashed border-gray-300 hover:border-primary/50 transition-colors cursor-pointer"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="p-8 text-center">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-900">
              Clique para selecionar ou arraste arquivos aqui
            </p>
            <p className="text-sm text-gray-600">
              Tipos aceitos: {uploadConfig.allowedExtensions.join(', ')}
            </p>
            <p className="text-xs text-gray-500">
              Máximo: {formatFileSize(uploadConfig.maxFileSize)} por arquivo • {uploadConfig.maxFiles} arquivos
            </p>
          </div>
        </div>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        accept={uploadConfig.allowedTypes.join(',')}
        onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
        className="hidden"
      />

      {/* Lista de arquivos */}
      {files.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">
            Arquivos Selecionados ({files.length}/{uploadConfig.maxFiles})
          </h4>

          {files.map((filePreview) => {
            const progress = uploadProgress[filePreview.id]
            const isError = !!filePreview.error

            return (
              <Card key={filePreview.id} className={`p-4 ${isError ? 'border-red-200 bg-red-50' : ''}`}>
                <div className="flex items-center gap-4">
                  {/* Ícone do arquivo */}
                  <div className="flex-shrink-0">
                    {getFileIcon(filePreview.file.type)}
                  </div>

                  {/* Preview da imagem/vídeo */}
                  {filePreview.preview && filePreview.type === 'image' && (
                    <div className="w-16 h-16 flex-shrink-0">
                      <img
                        src={filePreview.preview}
                        alt="Preview"
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                  )}

                  {/* Informações do arquivo */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-gray-900 truncate">
                        {filePreview.file.name}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {formatFileSize(filePreview.file.size)}
                      </Badge>
                    </div>

                    {isError ? (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {filePreview.error}
                      </p>
                    ) : progress ? (
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          {progress.status === 'uploading' && (
                            <span className="text-blue-600">Enviando... {progress.progress}%</span>
                          )}
                          {progress.status === 'processing' && (
                            <span className="text-yellow-600">Processando...</span>
                          )}
                          {progress.status === 'completed' && (
                            <span className="text-green-600 flex items-center gap-1">
                              <Check className="h-3 w-3" />
                              Concluído
                            </span>
                          )}
                          {progress.status === 'error' && (
                            <span className="text-red-600 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Erro no upload
                            </span>
                          )}
                        </div>

                        {progress.status === 'uploading' && (
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                              style={{ width: `${progress.progress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">Pronto para envio</p>
                    )}
                  </div>

                  {/* Ações */}
                  <div className="flex items-center gap-2">
                    {filePreview.preview && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(filePreview.preview, '_blank')
                        }}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                    )}

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(filePreview.id)
                      }}
                      disabled={progress?.status === 'uploading'}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* Botões de ação */}
      {files.length > 0 && (
        <div className="flex items-center gap-4">
          <Button
            onClick={uploadFiles}
            disabled={isUploading || files.every(f => f.error)}
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            {isUploading ? 'Enviando...' : `Enviar ${files.filter(f => !f.error).length} arquivo(s)`}
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              setFiles([])
              setUploadProgress({})
            }}
            disabled={isUploading}
          >
            Limpar Tudo
          </Button>
        </div>
      )}
    </div>
  )
}