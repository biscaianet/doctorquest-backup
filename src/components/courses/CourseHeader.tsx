import { Course, CourseModule, Lesson } from '@/types/course'
import { Menu, Expand, Minimize, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { LanguageSelector } from '@/components/LanguageSelector'
import { useLanguage } from '@/hooks/useLanguage'
import { useRouter } from 'next/navigation'

interface CourseHeaderProps {
  course: Course
  currentModule: CourseModule | null
  currentLesson: Lesson | null
  onMenuClick: () => void
  onExpandAll: () => void
  onCollapseAll: () => void
}

export function CourseHeader({
  course,
  currentModule,
  currentLesson,
  onMenuClick,
  onExpandAll,
  onCollapseAll
}: CourseHeaderProps) {
  const router = useRouter()
  const { t } = useLanguage()

  const breadcrumbs = [
    t('navigation.home'),
    currentModule?.title || '',
    currentLesson?.title || ''
  ].filter(Boolean).join(' • ')

  const handleBackToCourses = () => {
    router.push('/courses')
  }

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            className="lg:hidden flex-shrink-0"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="text-xs sm:text-sm text-gray-600 truncate">
            {breadcrumbs}
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          <LanguageSelector />

          <Button
            variant="outline"
            size="sm"
            onClick={handleBackToCourses}
            className="text-xs sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden xs:inline">{t('navigation.back')}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onExpandAll}
            className="hidden md:flex"
          >
            <Expand className="h-4 w-4 mr-2" />
            {t('courses.expandAll')}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onCollapseAll}
            className="hidden md:flex"
          >
            <Minimize className="h-4 w-4 mr-2" />
            {t('courses.collapseAll')}
          </Button>
        </div>
      </div>
    </header>
  )
}