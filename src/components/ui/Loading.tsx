'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const LoadingSpinner = React.forwardRef<HTMLDivElement, LoadingSpinnerProps>(
  ({ size = 'md', className, ...props }, ref) => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-6 h-6',
      lg: 'w-8 h-8'
    }

    return (
      <div
        className={cn('flex items-center justify-center', className)}
        ref={ref}
        {...props}
      >
        <Loader2 className={cn('animate-spin text-primary-500', sizeClasses[size])} />
      </div>
    )
  }
)

LoadingSpinner.displayName = 'LoadingSpinner'

interface LoadingSkeletonProps {
  className?: string
  rows?: number
}

export const LoadingSkeleton = React.forwardRef<HTMLDivElement, LoadingSkeletonProps>(
  ({ className, rows = 3, ...props }, ref) => {
    return (
      <div className={cn('space-y-3', className)} ref={ref} {...props}>
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 bg-neutral-200 rounded shimmer" />
            <div className="h-4 bg-neutral-200 rounded shimmer w-3/4" />
            {index < rows - 1 && <div className="h-4 bg-neutral-200 rounded shimmer w-1/2" />}
          </div>
        ))}
      </div>
    )
  }
)

LoadingSkeleton.displayName = 'LoadingSkeleton'

interface CardSkeletonProps {
  className?: string
}

export const CardSkeleton = React.forwardRef<HTMLDivElement, CardSkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        className={cn('card p-6 space-y-4', className)}
        ref={ref}
        {...props}
      >
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-neutral-200 rounded-full shimmer" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-neutral-200 rounded shimmer w-3/4" />
            <div className="h-3 bg-neutral-200 rounded shimmer w-1/2" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="h-3 bg-neutral-200 rounded shimmer" />
          <div className="h-3 bg-neutral-200 rounded shimmer w-5/6" />
          <div className="h-3 bg-neutral-200 rounded shimmer w-4/6" />
        </div>

        <div className="flex justify-between items-center pt-4">
          <div className="h-8 bg-neutral-200 rounded shimmer w-20" />
          <div className="h-8 bg-neutral-200 rounded shimmer w-24" />
        </div>
      </div>
    )
  }
)

CardSkeleton.displayName = 'CardSkeleton'

interface LoadingPageProps {
  message?: string
  className?: string
}

export const LoadingPage = React.forwardRef<HTMLDivElement, LoadingPageProps>(
  ({ message = 'Carregando...', className, ...props }, ref) => {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center min-h-[400px] space-y-4',
          className
        )}
        ref={ref}
        {...props}
      >
        <div className="relative">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🏥</span>
          </div>
          <Loader2 className="absolute inset-0 w-16 h-16 text-primary-500 animate-spin" />
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-lg font-medium text-neutral-900">{message}</h3>
          <p className="text-sm text-neutral-500">Por favor, aguarde um momento...</p>
        </div>
      </div>
    )
  }
)

LoadingPage.displayName = 'LoadingPage'

interface EmptyStateProps {
  icon?: React.ReactNode
  title?: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({
    icon = '📝',
    title = 'Nenhum item encontrado',
    description = 'Não há itens para exibir no momento.',
    action,
    className,
    ...props
  }, ref) => {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center text-center space-y-4 py-12',
          className
        )}
        ref={ref}
        {...props}
      >
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center text-2xl">
          {typeof icon === 'string' ? icon : icon}
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-medium text-neutral-900">{title}</h3>
          <p className="text-sm text-neutral-500 max-w-sm">{description}</p>
        </div>

        {action && (
          <div className="mt-4">
            {action}
          </div>
        )}
      </div>
    )
  }
)

EmptyState.displayName = 'EmptyState'