'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useAuthUnified as useAuth } from '@/hooks/useAuthUnified'
import { useLanguage } from '@/hooks/useLanguage'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/logo'
import { LanguageSelector } from '@/components/LanguageSelector'
import {
  Search,
  Bell,
  User,
  Menu,
  X,
  BookOpen,
  GamepadIcon,
  Trophy,
  Settings,
  LogOut
} from 'lucide-react'

export default function Navbar() {
  const { user, signOut, authMode } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  // Helper functions to get user data consistently
  const getUserName = () => {
    if (authMode === 'local') {
      return user?.name || t('profile.defaultUser')
    }
    return user?.user_metadata?.name || t('profile.defaultUser')
  }

  const getUserEmail = () => {
    return user?.email || ''
  }

  const getUserAvatar = () => {
    if (authMode === 'supabase') {
      return user?.user_metadata?.avatar_url
    }
    return null // Local auth doesn't have avatars
  }

  const getUserInitial = () => {
    const name = getUserName()
    const email = getUserEmail()
    return name?.[0] || email?.[0]?.toUpperCase() || 'U'
  }

  const navigation = [
    { name: t('navigation.dashboard'), href: '/dashboard', icon: BookOpen },
    { name: t('navbar.courses'), href: '/courses', icon: BookOpen },
    { name: t('navbar.quiz'), href: '/quiz', icon: GamepadIcon },
    { name: t('navbar.game'), href: '/game', icon: GamepadIcon },
    { name: t('navbar.achievements'), href: '/achievements', icon: Trophy },
  ]

  const handleSignOut = async () => {
    await signOut()
    setIsProfileOpen(false)
  }

  if (!user) {
    return (
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Logo href="/dashboard" size="md" />

            {/* Auth buttons */}
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <Link href="/auth/login">
                <Button variant="ghost">{t('navigation.signin')}</Button>
              </Link>
              <Link href="/auth/register">
                <Button>{t('navbar.register')}</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo href="/dashboard" size="md" />

          {/* Search bar - hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-lg bg-white text-sm text-black placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder={t('navbar.searchPlaceholder')}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-1 text-neutral-600 hover:text-primary-600 transition-colors"
              >
                <item.icon className="h-4 w-4" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            ))}

            {/* Language Selector */}
            <LanguageSelector />

            {/* Notifications */}
            <button className="relative p-2 text-neutral-600 hover:text-primary-600 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                {getUserAvatar() ? (
                  <img
                    src={getUserAvatar()}
                    alt={getUserName()}
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {getUserInitial()}
                    </span>
                  </div>
                )}
                <span className="text-sm font-medium text-neutral-700">
                  {getUserName()}
                </span>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 py-1">
                  <Link
                    href="/profile"
                    className="flex items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="h-4 w-4 mr-2" />
                    {t('navigation.profile')}
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    {t('navbar.settings')}
                  </Link>
                  <hr className="my-1 border-neutral-200" />
                  <button
                    onClick={handleSignOut}
                    className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    {t('navbar.signout')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-neutral-600 hover:text-primary-600 hover:bg-neutral-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <div className="px-4 py-2 space-y-1">
            {/* Search on mobile */}
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-lg bg-white text-sm text-black placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder={t('navbar.searchPlaceholder')}
              />
            </div>

            {/* Navigation items */}
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-neutral-600 hover:text-primary-600 hover:bg-neutral-100"
                onClick={() => setIsMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}

            {/* Language Selector */}
            <div className="px-3 py-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-neutral-700">{t('navbar.language')}:</span>
                <LanguageSelector />
              </div>
            </div>

            {/* Profile section */}
            <div className="pt-4 border-t border-neutral-200 mt-4">
              <div className="flex items-center px-3 py-2">
                {getUserAvatar() ? (
                  <img
                    src={getUserAvatar()}
                    alt={getUserName()}
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {getUserInitial()}
                    </span>
                  </div>
                )}
                <div className="ml-3">
                  <div className="text-base font-medium text-neutral-800">
                    {getUserName()}
                  </div>
                  <div className="text-sm text-neutral-500">{getUserEmail()}</div>
                </div>
              </div>

              <Link
                href="/profile"
                className="flex items-center px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="h-5 w-5 mr-2" />
                {t('navigation.profile')}
              </Link>

              <Link
                href="/settings"
                className="flex items-center px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Settings className="h-5 w-5 mr-2" />
                {t('navbar.settings')}
              </Link>

              <button
                onClick={handleSignOut}
                className="flex items-center w-full px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 rounded-lg"
              >
                <LogOut className="h-5 w-5 mr-2" />
                {t('navbar.signout')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}