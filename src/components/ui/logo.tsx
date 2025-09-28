'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  href?: string
}

export const Logo = React.forwardRef<HTMLDivElement, LogoProps>(
  ({ className, size = 'md', showText = true, href, ...props }, ref) => {
    const sizes = {
      sm: { width: 120, height: 30 },
      md: { width: 160, height: 40 },
      lg: { width: 200, height: 50 }
    }

    const LogoContent = () => (
      <div
        className={cn(
          'flex items-center space-x-2',
          className
        )}
        ref={ref}
        {...props}
      >
        {showText ? (
          <Image
            src="/images/logo_DoctorQuest.png"
            alt="DoctorQuest"
            width={sizes[size].width}
            height={sizes[size].height}
            className="h-auto"
            priority
          />
        ) : (
          // Just the icon
          <Image
            src="/images/logo_icone_DoctorQuest.png"
            alt="DoctorQuest Icon"
            width={size === 'sm' ? 32 : size === 'md' ? 40 : 48}
            height={size === 'sm' ? 32 : size === 'md' ? 40 : 48}
            className="h-auto"
            priority
          />
        )}
      </div>
    )

    if (href) {
      return (
        <Link href={href}>
          <LogoContent />
        </Link>
      )
    }

    return <LogoContent />
  }
)

Logo.displayName = 'Logo'