'use client'

import { useState, useEffect } from 'react'
import { UploadFile, FileUploadConfig, DEFAULT_UPLOAD_CONFIGS } from '@/types/upload'
import { FileUpload } from './FileUpload'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui'
import {
  File,
  Image,
  Video,
  FileText,
  Music,
  Download,
  Eye,
  Trash2,
  Edit,
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  User,
  FolderOpen
} from 'lucide-react'

interface FileManagerProps {
  uploadConfig?: FileUploadConfig
  uploadType?: 'video' | 'pdf' | 'image' | 'audio' | 'document'
  onFileSelect?: (file: UploadFile) => void
  multiple?: boolean
  showUpload?: boolean
  initialFiles?: UploadFile[]
}

export function FileManager({
  uploadConfig,
  uploadType = 'document',
  onFileSelect,
  multiple = false,
  showUpload = true,
  initialFiles = []
}: FileManagerProps) {
  const [files, setFiles] = useState<UploadFile[]>(initialFiles)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size' | 'type'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const config = uploadConfig || DEFAULT_UPLOAD_CONFIGS[uploadType]

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getFileIcon = (fileType: string, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClasses = {
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-12 w-12'
    }

    if (fileType.startsWith('image/')) return <Image className={`${sizeClasses[size]} text-blue-600`} />
    if (fileType.startsWith('video/')) return <Video className={`${sizeClasses[size]} text-purple-600`} />
    if (fileType === 'application/pdf') return <FileText className={`${sizeClasses[size]} text-red-600`} />
    if (fileType.startsWith('audio/')) return <Music className={`${sizeClasses[size]} text-green-600`} />
    return <File className={`${sizeClasses[size]} text-gray-600`} />
  }

  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      'video': 'bg-purple-100 text-purple-800',
      'pdf': 'bg-red-100 text-red-800',
      'image': 'bg-blue-100 text-blue-800',
      'audio': 'bg-green-100 text-green-800',
      'document': 'bg-gray-100 text-gray-800'
    }
    return colors[category] || colors['document']
  }

  const handleUploadComplete = (uploadedFiles: UploadFile[]) => {
    setFiles(prev => [...prev, ...uploadedFiles])
  }

  const handleFileClick = (file: UploadFile) => {
    if (multiple) {
      setSelectedFiles(prev => {
        if (prev.includes(file.id)) {
          return prev.filter(id => id !== file.id)
        } else {
          return [...prev, file.id]
        }
      })
    } else {
      onFileSelect?.(file)
    }
  }

  const handleDeleteFiles = (fileIds: string[]) => {
    setFiles(prev => prev.filter(file => !fileIds.includes(file.id)))
    setSelectedFiles(prev => prev.filter(id => !fileIds.includes(id)))
  }

  const filteredAndSortedFiles = files
    .filter(file => {
      const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesFilter = filterType === 'all' || file.category === filterType
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      let aValue: any, bValue: any

      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase()
          bValue = b.name.toLowerCase()
          break
        case 'date':
          aValue = a.uploadedAt.getTime()
          bValue = b.uploadedAt.getTime()
          break
        case 'size':
          aValue = a.size
          bValue = b.size
          break
        case 'type':
          aValue = a.type
          bValue = b.type
          break
        default:
          return 0
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

  const fileTypes = Array.from(new Set(files.map(f => f.category)))

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      {showUpload && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Upload de Arquivos</h3>
          <FileUpload
            config={config}
            uploadType={uploadType}
            multiple={true}
            onUploadComplete={handleUploadComplete}
          />
        </div>
      )}

      {/* File Management */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Arquivos ({filteredAndSortedFiles.length})
          </h3>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant={viewMode === 'list' ? 'default' : 'outline'}
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar arquivos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Todos os tipos</option>
            {fileTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-')
              setSortBy(field as any)
              setSortOrder(order as any)
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="date-desc">Mais recente</option>
            <option value="date-asc">Mais antigo</option>
            <option value="name-asc">Nome A-Z</option>
            <option value="name-desc">Nome Z-A</option>
            <option value="size-desc">Maior tamanho</option>
            <option value="size-asc">Menor tamanho</option>
            <option value="type-asc">Tipo A-Z</option>
          </select>
        </div>

        {/* Selected Files Actions */}
        {selectedFiles.length > 0 && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900">
                {selectedFiles.length} arquivo(s) selecionado(s)
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDeleteFiles(selectedFiles)}
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Excluir
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedFiles([])}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Files List */}
        {filteredAndSortedFiles.length === 0 ? (
          <Card className="p-8 text-center">
            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {files.length === 0 ? 'Nenhum arquivo encontrado' : 'Nenhum arquivo corresponde aos filtros'}
            </p>
          </Card>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredAndSortedFiles.map((file) => (
              <Card
                key={file.id}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedFiles.includes(file.id) ? 'ring-2 ring-primary bg-primary/5' : ''
                }`}
                onClick={() => handleFileClick(file)}
              >
                <div className="text-center space-y-3">
                  {/* File Preview */}
                  <div className="flex justify-center">
                    {file.category === 'image' ? (
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={file.url}
                          alt={file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                        {getFileIcon(file.type, 'lg')}
                      </div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="space-y-2">
                    <p className="font-medium text-sm text-gray-900 truncate" title={file.name}>
                      {file.name}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <Badge className={getCategoryBadgeColor(file.category)}>
                        {file.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(file.url, '_blank')
                      }}
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteFiles([file.id])
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAndSortedFiles.map((file) => (
              <Card
                key={file.id}
                className={`p-4 cursor-pointer transition-all hover:bg-gray-50 ${
                  selectedFiles.includes(file.id) ? 'ring-2 ring-primary bg-primary/5' : ''
                }`}
                onClick={() => handleFileClick(file)}
              >
                <div className="flex items-center gap-4">
                  {/* Checkbox */}
                  {multiple && (
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => {}}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  )}

                  {/* File Icon/Preview */}
                  <div className="flex-shrink-0">
                    {file.category === 'image' ? (
                      <div className="w-12 h-12 rounded overflow-hidden bg-gray-100">
                        <img
                          src={file.url}
                          alt={file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      getFileIcon(file.type, 'md')
                    )}
                  </div>

                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-gray-900 truncate">{file.name}</p>
                      <Badge className={getCategoryBadgeColor(file.category)}>
                        {file.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{formatFileSize(file.size)}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {file.uploadedAt.toLocaleDateString('pt-BR')}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {file.uploadedBy}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(file.url, '_blank')
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Add download logic here
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteFiles([file.id])
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}