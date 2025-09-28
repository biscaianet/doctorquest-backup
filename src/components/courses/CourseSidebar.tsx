import { Course, CourseModule } from '@/types/course'
import { ChevronRight, Play, FileText, HelpCircle, Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

interface CourseSidebarProps {
  course: Course
  currentLessonId: string
  completedLessons: Set<string>
  expandedModules: Set<string>
  isOpen: boolean
  progressPercentage: number
  onLessonSelect: (lessonId: string) => void
  onModuleToggle: (moduleId: string) => void
  onClose: () => void
}

export function CourseSidebar({
  course,
  currentLessonId,
  completedLessons,
  expandedModules,
  isOpen,
  progressPercentage,
  onLessonSelect,
  onModuleToggle,
  onClose
}: CourseSidebarProps) {
  const totalLessons = course.modules.reduce((acc, module) => acc + module.lessons.length, 0)
  const completedCount = completedLessons.size

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="h-4 w-4" />
      case 'material':
        return <FileText className="h-4 w-4" />
      case 'quiz':
        return <HelpCircle className="h-4 w-4" />
      default:
        return <Play className="h-4 w-4" />
    }
  }

  return (
    <>
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-gray-200 w-80 max-w-[80vw] sm:max-w-none flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out z-50 h-screen",
        "lg:translate-x-0 lg:static lg:z-auto",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "fixed inset-y-0 left-0 lg:relative"
      )}>
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-24 h-12 rounded-lg overflow-hidden bg-white border border-gray-200 shadow-sm">
                <Image
                  src="/images/Logo_Mestre do ECG.jpg"
                  alt="Logo Mestre do ECG"
                  width={96}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="font-semibold text-gray-900">{course.title}</h1>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 hover:bg-gray-100 rounded"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modules */}
        <nav className="flex-1 overflow-y-auto p-3 sm:p-4 scrollbar scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
          <div className="space-y-2 pb-4">
            {course.modules.map((module) => (
              <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Module Header */}
                <button
                  onClick={() => onModuleToggle(module.id)}
                  className="w-full flex items-center gap-3 p-3 sm:p-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                  <ChevronRight className={cn(
                    "h-4 w-4 transition-transform text-gray-400",
                    expandedModules.has(module.id) && "rotate-90"
                  )} />
                  <span className="font-medium text-gray-900 text-sm">{module.title}</span>
                </button>

                {/* Module Lessons */}
                {expandedModules.has(module.id) && (
                  <div className="border-t border-gray-200">
                    {module.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => onLessonSelect(lesson.id)}
                        className={cn(
                          "w-full flex items-center gap-3 p-2 sm:p-3 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors border-t border-gray-100 first:border-t-0 touch-manipulation",
                          currentLessonId === lesson.id && "bg-[#1FB98A]/10 border-l-4 border-l-[#1FB98A]"
                        )}
                      >
                        {/* Completion Status */}
                        <div className={cn(
                          "w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0",
                          completedLessons.has(lesson.id)
                            ? "bg-[#1FB98A] border-[#1FB98A]"
                            : "border-gray-300"
                        )}>
                          {completedLessons.has(lesson.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>

                        {/* Lesson Icon */}
                        <div className="text-gray-400 flex-shrink-0">
                          {getLessonIcon(lesson.type)}
                        </div>

                        {/* Lesson Title */}
                        <div className="flex-1 min-w-0">
                          <span className={cn(
                            "text-sm block truncate",
                            currentLessonId === lesson.id ? "text-[#1FB98A] font-medium" : "text-gray-700"
                          )}>
                            {lesson.title}
                          </span>
                          {lesson.duration && (
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Progress Footer */}
        <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50">
          <div className="mb-3">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{progressPercentage}% concluído</span>
              <span>{completedCount} de {totalLessons} aulas</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-[#1FB98A] to-[#6C4FE6] h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}