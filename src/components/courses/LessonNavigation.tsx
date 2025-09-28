import { ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface LessonNavigationProps {
  canGoPrev: boolean
  canGoNext: boolean
  isCompleted: boolean
  onPrev: () => void
  onNext: () => void
  onComplete: () => void
}

export function LessonNavigation({
  canGoPrev,
  canGoNext,
  isCompleted,
  onPrev,
  onNext,
  onComplete
}: LessonNavigationProps) {
  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Previous Button */}
        <Button
          variant="outline"
          onClick={onPrev}
          disabled={!canGoPrev}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Aula anterior
        </Button>

        <div className="flex items-center gap-3">
          {/* Complete Button */}
          <Button
            variant={isCompleted ? "secondary" : "default"}
            onClick={onComplete}
            disabled={isCompleted}
            className="flex items-center gap-2 bg-[#1FB98A] hover:bg-[#1FB98A]/90 text-white"
          >
            <Check className="h-4 w-4" />
            {isCompleted ? 'Concluída' : 'Concluir aula'}
          </Button>

          {/* Next Button */}
          <Button
            onClick={onNext}
            disabled={!canGoNext}
            className="flex items-center gap-2 bg-[#6C4FE6] hover:bg-[#6C4FE6]/90"
          >
            Próxima aula
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-500 text-center">
        <p>💡 Dica: Use os botões acima para navegar entre as aulas. O progresso fica salvo automaticamente.</p>
      </div>
    </div>
  )
}