'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'success' | 'warning' | 'error'
  showValue?: boolean
  className?: string
  animated?: boolean
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({
    value,
    max = 100,
    size = 'md',
    variant = 'default',
    showValue = false,
    className,
    animated = false,
    ...props
  }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    const sizeClasses = {
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4'
    }

    const variantClasses = {
      default: 'from-primary-500 to-secondary-500',
      success: 'from-green-400 to-green-600',
      warning: 'from-yellow-400 to-orange-500',
      error: 'from-red-400 to-red-600'
    }

    return (
      <div className={cn('relative', className)} ref={ref} {...props}>
        <div className={cn(
          'w-full bg-neutral-200 rounded-full overflow-hidden',
          sizeClasses[size]
        )}>
          <div
            className={cn(
              'h-full bg-gradient-to-r transition-all duration-500 ease-out',
              variantClasses[variant],
              animated && 'animate-pulse-slow'
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-neutral-700">
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    )
  }
)

Progress.displayName = 'Progress'

interface CircularProgressProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  className?: string
  children?: React.ReactNode
}

export const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({
    value,
    max = 100,
    size = 120,
    strokeWidth = 8,
    className,
    children,
    ...props
  }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div
        className={cn('relative inline-flex items-center justify-center', className)}
        style={{ width: size, height: size }}
        ref={ref}
        {...props}
      >
        <svg
          className="transform -rotate-90"
          width={size}
          height={size}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-neutral-200"
          />

          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#gradient)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1FB98A" />
              <stop offset="100%" stopColor="#6C4FE6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          {children || (
            <span className="text-2xl font-bold text-neutral-700">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      </div>
    )
  }
)

CircularProgress.displayName = 'CircularProgress'