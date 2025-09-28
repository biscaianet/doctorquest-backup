'use client'

import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui'
import { Progress } from '@/components/ui/Progress'
import { BookOpen } from 'lucide-react'

interface QuizProgressProps {
  current: number
  total: number
  progress: number
  quizTitle: string
}

export function QuizProgress({ current, total, progress, quizTitle }: QuizProgressProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{quizTitle}</h3>
            <p className="text-sm text-gray-600">
              Pergunta {current} de {total}
            </p>
          </div>
        </div>

        <Badge variant="outline">
          {Math.round(progress)}% concluído
        </Badge>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progresso</span>
          <span>{current}/{total}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </Card>
  )
}