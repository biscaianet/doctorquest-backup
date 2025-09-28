'use client'

import { ReactNode } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

interface AppLayoutProps {
  children: ReactNode
  showFooter?: boolean
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full'
  className?: string
}

export default function AppLayout({
  children,
  showFooter = true,
  maxWidth = '7xl',
  className = ''
}: AppLayoutProps) {
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full'
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <Navbar />

      <main className={`flex-grow ${className}`}>
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 py-8 ${maxWidthClasses[maxWidth]}`}>
          {children}
        </div>
      </main>

      {showFooter && <Footer />}
    </div>
  )
}