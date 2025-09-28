'use client'

import React from 'react'
import Image from 'next/image'
import { cn, getInitials } from '@/lib/utils'

interface AvatarProps {
  src?: string | null
  alt?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  className?: string
  showOnlineStatus?: boolean
  isOnline?: boolean
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({
    src,
    alt,
    name = '',
    size = 'md',
    className,
    showOnlineStatus = false,
    isOnline = false,
    ...props
  }, ref) => {
    const sizeClasses = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
      xl: 'w-16 h-16 text-xl',
      '2xl': 'w-20 h-20 text-2xl'
    }

    const statusSizeClasses = {
      xs: 'w-1.5 h-1.5',
      sm: 'w-2 h-2',
      md: 'w-2.5 h-2.5',
      lg: 'w-3 h-3',
      xl: 'w-4 h-4',
      '2xl': 'w-5 h-5'
    }

    const initials = getInitials(name || alt || '')

    return (
      <div
        className={cn('relative inline-flex items-center justify-center', className)}
        ref={ref}
        {...props}
      >
        <div className={cn(
          'relative rounded-full overflow-hidden bg-primary-500 flex items-center justify-center',
          sizeClasses[size]
        )}>
          {src ? (
            <Image
              src={src}
              alt={alt || name || 'Avatar'}
              fill
              className="object-cover"
              sizes={`
                ${size === 'xs' ? '24px' :
                  size === 'sm' ? '32px' :
                  size === 'md' ? '40px' :
                  size === 'lg' ? '48px' :
                  size === 'xl' ? '64px' : '80px'
                }
              `}
            />
          ) : (
            <span className="font-medium text-white">
              {initials}
            </span>
          )}
        </div>

        {showOnlineStatus && (
          <div
            className={cn(
              'absolute bottom-0 right-0 rounded-full ring-2 ring-white',
              statusSizeClasses[size],
              isOnline ? 'bg-green-400' : 'bg-gray-400'
            )}
          />
        )}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'

interface AvatarGroupProps {
  children: React.ReactNode
  max?: number
  className?: string
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, max = 5, className, ...props }, ref) => {
    const childrenArray = React.Children.toArray(children)
    const visibleChildren = childrenArray.slice(0, max)
    const remainingCount = Math.max(0, childrenArray.length - max)

    return (
      <div
        className={cn('flex -space-x-2', className)}
        ref={ref}
        {...props}
      >
        {visibleChildren.map((child, index) => (
          <div
            key={index}
            className="ring-2 ring-white rounded-full"
            style={{ zIndex: visibleChildren.length - index }}
          >
            {child}
          </div>
        ))}

        {remainingCount > 0 && (
          <div
            className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-100 text-neutral-600 text-sm font-medium ring-2 ring-white"
            style={{ zIndex: 0 }}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    )
  }
)

AvatarGroup.displayName = 'AvatarGroup'