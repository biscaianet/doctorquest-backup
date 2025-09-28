'use client'

import React, { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Avatar, Badge } from '@/components/ui'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import { User, Mail, Calendar, MapPin, Phone, Edit, Save, X } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function ProfilePage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user ? ('user_metadata' in user ? user.user_metadata?.name : user.name) || '' : '',
    email: user?.email || '',
    phone: '',
    location: '',
    bio: ''
  })

  const handleSave = () => {
    // TODO: Implement save functionality
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Reset form data
    setFormData({
      name: user ? ('user_metadata' in user ? user.user_metadata?.name : user.name) || '' : '',
      email: user?.email || '',
      phone: '',
      location: '',
      bio: ''
    })
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black">{t('profile.title')}</h1>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              {t('profile.editButton')}
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button onClick={handleSave} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                {t('profile.saveButton')}
              </Button>
              <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
                <X className="h-4 w-4" />
                {t('profile.cancelButton')}
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar
                  size="xl"
                  className="mx-auto mb-4"
                  src={user && 'user_metadata' in user ? user.user_metadata?.avatar_url : undefined}
                  name={user ? ('user_metadata' in user ? user.user_metadata?.name : user.name) || user.email : ''}
                  alt={user ? ('user_metadata' in user ? user.user_metadata?.name : user.name) || user.email : ''}
                />
                <h2 className="text-xl font-semibold text-black mb-2">
                  {user ? ('user_metadata' in user ? user.user_metadata?.name : user.name) || t('profile.defaultUser') : t('profile.defaultUser')}
                </h2>
                <p className="text-gray-600 mb-4">{user?.email}</p>
                <div className="flex justify-center gap-2 mb-4">
                  <Badge variant="secondary">{t('profile.badges.student')}</Badge>
                  <Badge variant="outline">{t('profile.badges.level')}</Badge>
                </div>
                <div className="text-sm text-gray-600">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Calendar className="h-4 w-4" />
                    {t('profile.memberSince')} {new Date(user && 'created_at' in user ? user.created_at || Date.now() : Date.now()).toLocaleDateString('pt-BR')}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-black">{t('profile.statistics.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('profile.statistics.completedCourses')}</span>
                  <span className="font-semibold text-black">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('profile.statistics.quizzesCompleted')}</span>
                  <span className="font-semibold text-black">48</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('profile.statistics.achievements')}</span>
                  <span className="font-semibold text-black">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('profile.statistics.totalScore')}</span>
                  <span className="font-semibold text-black">2,456</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-black">{t('profile.personalInfo.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                      {t('profile.personalInfo.fullName')}
                    </label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                      {t('profile.personalInfo.email')}
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={true} // Email should not be editable
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">
                      {t('profile.personalInfo.phone')}
                    </label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!isEditing}
                      placeholder={t('profile.personalInfo.phonePlaceholder')}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-black mb-2">
                      {t('profile.personalInfo.location')}
                    </label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      disabled={!isEditing}
                      placeholder={t('profile.personalInfo.locationPlaceholder')}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-black mb-2">
                    {t('profile.personalInfo.aboutMe')}
                  </label>
                  <textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    disabled={!isEditing}
                    placeholder={t('profile.personalInfo.bioPlaceholder')}
                    className="w-full min-h-24 px-3 py-2 border border-neutral-300 rounded-lg bg-white text-black disabled:opacity-50 disabled:cursor-not-allowed"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-black">{t('profile.security.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-black">{t('profile.security.changePassword.title')}</h3>
                    <p className="text-sm text-gray-600">{t('profile.security.changePassword.description')}</p>
                  </div>
                  <Button variant="outline">{t('profile.security.changePassword.button')}</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-black">{t('profile.security.twoFactor.title')}</h3>
                    <p className="text-sm text-gray-600">{t('profile.security.twoFactor.description')}</p>
                  </div>
                  <Button variant="outline">{t('profile.security.twoFactor.button')}</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}