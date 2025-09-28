'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import AppLayout from '@/components/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@/components/ui'
import { ecgCourse } from '@/data/ecg-course'
import { Course } from '@/types/course'
import { BookOpen, Clock, Users, Star, Play, Award, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function CoursesPage() {
  const { t } = useLanguage()
  // Por enquanto, apenas o curso ECG está disponível
  const courses: Course[] = [ecgCourse]

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner':
        return t('courses.levels.beginner')
      case 'intermediate':
        return t('courses.levels.intermediate')
      case 'advanced':
        return t('courses.levels.advanced')
      default:
        return level
    }
  }

  const getTotalLessons = (course: Course) => {
    return course.modules.reduce((acc, module) => acc + module.lessons.length, 0)
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-black mb-4">{t('courses.title')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('courses.subtitle')}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <BookOpen className="h-5 w-5 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-black">{courses.length}</div>
              <div className="text-sm text-gray-600">{t('courses.stats.courses')}</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Play className="h-5 w-5 text-secondary-600" />
              </div>
              <div className="text-2xl font-bold text-black">
                {courses.reduce((acc, course) => acc + getTotalLessons(course), 0)}
              </div>
              <div className="text-sm text-gray-600">{t('courses.stats.lessons')}</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Users className="h-5 w-5 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-black">2.5k+</div>
              <div className="text-sm text-gray-600">{t('courses.stats.students')}</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Award className="h-5 w-5 text-secondary-600" />
              </div>
              <div className="text-2xl font-bold text-black">95%</div>
              <div className="text-sm text-gray-600">{t('courses.stats.approval')}</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Course */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary-600" />
            <h2 className="text-2xl font-bold text-black">{t('courses.featured.title')}</h2>
          </div>

          <Card className="overflow-hidden">
            <div className="md:flex">
              {/* Course Image */}
              <div className="md:w-1/3 bg-gradient-to-br from-primary-100 to-secondary-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-24 rounded-xl overflow-hidden bg-white border-2 border-white shadow-lg mx-auto mb-4">
                    <Image
                      src="/images/Logo_Mestre do ECG.jpg"
                      alt="Logo Mestre do ECG"
                      width={192}
                      height={96}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <Badge className={getLevelColor(ecgCourse.level)}>
                    {getLevelLabel(ecgCourse.level)}
                  </Badge>
                </div>
              </div>

              {/* Course Content */}
              <div className="md:w-2/3 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-black mb-2">
                      {ecgCourse.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {ecgCourse.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg ml-4">
                    <Star className="h-4 w-4 text-yellow-600 fill-current" />
                    <span className="text-sm font-medium text-yellow-800">4.9</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">{ecgCourse.modules.length}</div>
                    <div className="text-sm text-gray-600">{t('courses.courseDetails.modules')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">{getTotalLessons(ecgCourse)}</div>
                    <div className="text-sm text-gray-600">{t('courses.courseDetails.lessons')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">{ecgCourse.duration}</div>
                    <div className="text-sm text-gray-600">{t('courses.courseDetails.duration')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">{t('courses.courseDetails.certificate')}</div>
                    <div className="text-sm text-gray-600">{t('courses.courseDetails.included')}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Link href={`/courses/${ecgCourse.id}`}>
                    <Button className="bg-primary-600 hover:bg-primary-700">
                      <Play className="h-4 w-4 mr-2" />
                      {t('courses.buttons.startCourse')}
                    </Button>
                  </Link>
                  <Button variant="outline">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {t('courses.buttons.viewDetails')}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* All Courses */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-6">{t('courses.allCourses.title')}</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-28 h-14 rounded-lg overflow-hidden bg-white border border-gray-200 shadow-sm">
                      <Image
                        src="/images/Logo_Mestre do ECG.jpg"
                        alt="Logo Mestre do ECG"
                        width={112}
                        height={56}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <Badge className={getLevelColor(course.level)}>
                      {getLevelLabel(course.level)}
                    </Badge>
                  </div>
                  <CardTitle className="text-black">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{getTotalLessons(course)} {t('courses.courseDetails.lessons').toLowerCase()}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600">{t('courses.allCourses.instructor')}</div>
                    <div className="font-medium text-black">{course.instructor}</div>
                  </div>

                  <Link href={`/courses/${course.id}`} className="block">
                    <Button className="w-full bg-secondary-600 hover:bg-secondary-700">
                      <Play className="h-4 w-4 mr-2" />
                      {t('courses.buttons.startCourse')}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}

            {/* Coming Soon Cards */}
            {[1, 2].map((item) => (
              <Card key={`coming-${item}`} className="border-2 border-dashed border-gray-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-gray-400" />
                  </div>
                  <CardTitle className="text-gray-500">{t('courses.comingSoon.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm mb-4">
                    {t('courses.comingSoon.description')}
                  </p>
                  <div className="space-y-2 mb-4">
                    <Badge variant="secondary">Cardiologia</Badge>
                    <Badge variant="secondary">Neurologia</Badge>
                  </div>
                  <Button disabled className="w-full">
                    {t('courses.comingSoon.button')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}