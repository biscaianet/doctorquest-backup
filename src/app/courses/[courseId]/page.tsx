'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { ecgCourse } from '@/data/ecg-course'
import { Course, CourseModule, Lesson, UserProgress } from '@/types/course'
import { CourseHeader } from '@/components/courses/CourseHeader'
import { CourseSidebar } from '@/components/courses/CourseSidebar'
import { LessonContent } from '@/components/courses/LessonContent'
import { LessonNavigation } from '@/components/courses/LessonNavigation'

export default function CoursePage() {
  const params = useParams()
  const courseId = params.courseId as string

  // Por enquanto, apenas o curso ECG está disponível
  const course = courseId === 'mestre-do-ecg' ? ecgCourse : null

  const [currentLessonId, setCurrentLessonId] = useState<string>('')
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['modulo-1']))

  // Carregar estado do localStorage
  useEffect(() => {
    if (!course) return

    const savedCompleted = localStorage.getItem(`course_${courseId}_completed`)
    const savedActive = localStorage.getItem(`course_${courseId}_active`)

    if (savedCompleted) {
      setCompletedLessons(new Set(JSON.parse(savedCompleted)))
    }

    if (savedActive) {
      setCurrentLessonId(savedActive)
    } else {
      // Primeira aula do primeiro módulo
      const firstLesson = course.modules[0]?.lessons[0]
      if (firstLesson) {
        setCurrentLessonId(firstLesson.id)
      }
    }
  }, [course, courseId])

  // Salvar estado no localStorage
  useEffect(() => {
    if (currentLessonId) {
      localStorage.setItem(`course_${courseId}_active`, currentLessonId)
    }
  }, [currentLessonId, courseId])

  useEffect(() => {
    localStorage.setItem(`course_${courseId}_completed`, JSON.stringify(Array.from(completedLessons)))
  }, [completedLessons, courseId])

  const getCurrentLesson = (): Lesson | null => {
    if (!course) return null

    for (const courseModule of course.modules) {
      const lesson = courseModule.lessons.find(l => l.id === currentLessonId)
      if (lesson) return lesson
    }
    return null
  }

  const getCurrentModule = (): CourseModule | null => {
    if (!course) return null

    for (const courseModule of course.modules) {
      if (courseModule.lessons.some(l => l.id === currentLessonId)) {
        return courseModule
      }
    }
    return null
  }

  const getAllLessons = (): Lesson[] => {
    if (!course) return []
    return course.modules.flatMap(courseModule => courseModule.lessons)
  }

  const navigateToLesson = (direction: 'prev' | 'next') => {
    const allLessons = getAllLessons()
    const currentIndex = allLessons.findIndex(l => l.id === currentLessonId)

    if (direction === 'prev' && currentIndex > 0) {
      setCurrentLessonId(allLessons[currentIndex - 1].id)
    } else if (direction === 'next' && currentIndex < allLessons.length - 1) {
      setCurrentLessonId(allLessons[currentIndex + 1].id)
    }
  }

  const completeLesson = () => {
    if (currentLessonId) {
      setCompletedLessons(prev => {
        const newSet = new Set(prev)
        newSet.add(currentLessonId)
        return newSet
      })
    }
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const newSet = new Set(prev)
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId)
      } else {
        newSet.add(moduleId)
      }
      return newSet
    })
  }

  const expandAllModules = () => {
    if (!course) return
    setExpandedModules(new Set(course.modules.map(courseModule => courseModule.id)))
  }

  const collapseAllModules = () => {
    setExpandedModules(new Set())
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Curso não encontrado</h1>
          <p className="text-gray-600">O curso solicitado não está disponível.</p>
        </div>
      </div>
    )
  }

  const currentLesson = getCurrentLesson()
  const currentModule = getCurrentModule()
  const allLessons = getAllLessons()
  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId)
  const progressPercentage = Math.round((completedLessons.size / allLessons.length) * 100)

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <CourseSidebar
        course={course}
        currentLessonId={currentLessonId}
        completedLessons={completedLessons}
        expandedModules={expandedModules}
        isOpen={isSidebarOpen}
        progressPercentage={progressPercentage}
        onLessonSelect={setCurrentLessonId}
        onModuleToggle={toggleModule}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <CourseHeader
          course={course}
          currentModule={currentModule}
          currentLesson={currentLesson}
          onMenuClick={() => setIsSidebarOpen(true)}
          onExpandAll={expandAllModules}
          onCollapseAll={collapseAllModules}
        />

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {currentLesson && (
              <>
                <LessonContent lesson={currentLesson} />

                <LessonNavigation
                  canGoPrev={currentIndex > 0}
                  canGoNext={currentIndex < allLessons.length - 1}
                  isCompleted={completedLessons.has(currentLessonId)}
                  onPrev={() => navigateToLesson('prev')}
                  onNext={() => navigateToLesson('next')}
                  onComplete={completeLesson}
                />
              </>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  )
}