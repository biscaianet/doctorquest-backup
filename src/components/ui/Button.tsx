'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            // Variants
            'bg-primary-500 hover:bg-primary-600 text-white focus:ring-primary-500': variant === 'default',
            'bg-secondary-500 hover:bg-secondary-600 text-white focus:ring-secondary-500': variant === 'secondary',
            'border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 focus:ring-primary-500': variant === 'outline',
            'hover:bg-neutral-100 text-neutral-700 focus:ring-primary-500': variant === 'ghost',
            'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500': variant === 'destructive',

            // Sizes
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-4 py-2 text-base': size === 'md',
            'px-6 py-3 text-lg': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'