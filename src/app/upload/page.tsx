'use client'

import React, { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@/components/ui'
import { FileManager } from '@/components/upload/FileManager'
import { FileUpload } from '@/components/upload/FileUpload'
import { UploadFile } from '@/types/upload'
import {
  Upload,
  Video,
  FileText,
  Image,
  Music,
  File,
  Cloud,
  HardDrive,
  Users,
  Zap
} from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function UploadPage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'video' | 'pdf' | 'image' | 'audio' | 'document'>('video')
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile[]>([])

  const handleUploadComplete = (files: UploadFile[]) => {
    setUploadedFiles(prev => [...prev, ...files])
  }

  const uploadTabs = [
    {
      id: 'video' as const,
      name: t('upload.uploadTabs.video.name'),
      icon: Video,
      color: 'text-purple-600',
      description: t('upload.uploadTabs.video.description')
    },
    {
      id: 'pdf' as const,
      name: t('upload.uploadTabs.pdf.name'),
      icon: FileText,
      color: 'text-red-600',
      description: t('upload.uploadTabs.pdf.description')
    },
    {
      id: 'image' as const,
      name: t('upload.uploadTabs.image.name'),
      icon: Image,
      color: 'text-blue-600',
      description: t('upload.uploadTabs.image.description')
    },
    {
      id: 'audio' as const,
      name: t('upload.uploadTabs.audio.name'),
      icon: Music,
      color: 'text-green-600',
      description: t('upload.uploadTabs.audio.description')
    },
    {
      id: 'document' as const,
      name: t('upload.uploadTabs.document.name'),
      icon: File,
      color: 'text-gray-600',
      description: t('upload.uploadTabs.document.description')
    }
  ]

  const getUploadStats = () => {
    const totalFiles = uploadedFiles.length
    const totalSize = uploadedFiles.reduce((acc, file) => acc + file.size, 0)
    const typeStats = uploadedFiles.reduce((acc, file) => {
      acc[file.category] = (acc[file.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return { totalFiles, totalSize, typeStats }
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const stats = getUploadStats()

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('upload.title')}</h1>
            <p className="text-gray-600">{t('upload.subtitle')}</p>
          </div>
          <Button variant="outline">
            <Cloud className="h-4 w-4 mr-2" />
            {t('upload.settings')}
          </Button>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Upload className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalFiles}</p>
                <p className="text-sm text-gray-600">{t('upload.stats.totalFiles')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <HardDrive className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{formatFileSize(stats.totalSize)}</p>
                <p className="text-sm text-gray-600">{t('upload.stats.usedSpace')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Video className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.typeStats.video || 0}</p>
                <p className="text-sm text-gray-600">{t('upload.stats.videos')}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Zap className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {Object.keys(stats.typeStats).length}
                </p>
                <p className="text-sm text-gray-600">{t('upload.stats.differentTypes')}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs de Upload */}
        <Card>
          <CardHeader>
            <CardTitle>{t('upload.uploadTabs.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2">
                {uploadTabs.map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? 'default' : 'outline'}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex items-center gap-2"
                  >
                    <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-white' : tab.color}`} />
                    {tab.name}
                  </Button>
                ))}
              </div>

              {/* Tab Description */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {(() => {
                    const currentTab = uploadTabs.find(tab => tab.id === activeTab)
                    const IconComponent = currentTab?.icon
                    return IconComponent ? (
                      <IconComponent className={`h-5 w-5 ${currentTab.color}`} />
                    ) : null
                  })()}
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {uploadTabs.find(tab => tab.id === activeTab)?.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {uploadTabs.find(tab => tab.id === activeTab)?.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Upload Component */}
              <FileUpload
                uploadType={activeTab}
                multiple={true}
                onUploadComplete={handleUploadComplete}
              />
            </div>
          </CardContent>
        </Card>

        {/* File Manager */}
        <Card>
          <CardHeader>
            <CardTitle>{t('upload.fileManager.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <FileManager
              uploadType={activeTab}
              showUpload={false}
              multiple={true}
              initialFiles={uploadedFiles}
            />
          </CardContent>
        </Card>

        {/* Exemplo de Integração com Curso */}
        <Card>
          <CardHeader>
            <CardTitle>{t('upload.courseIntegration.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600">
                {t('upload.courseIntegration.description')}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">{t('upload.courseIntegration.howToUse.title')}</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{t('upload.courseIntegration.howToUse.steps.upload')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{t('upload.courseIntegration.howToUse.steps.organize')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{t('upload.courseIntegration.howToUse.steps.associate')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{t('upload.courseIntegration.howToUse.steps.manage')}</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">{t('upload.courseIntegration.supportedTypes.title')}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {uploadTabs.map((tab) => (
                      <div key={tab.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <tab.icon className={`h-4 w-4 ${tab.color}`} />
                        <span className="text-sm font-medium text-gray-700">{tab.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <Button>
                  {t('upload.courseIntegration.buttons.associateToCourse')}
                </Button>
                <Button variant="outline">
                  {t('upload.courseIntegration.buttons.viewIntegrations')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}