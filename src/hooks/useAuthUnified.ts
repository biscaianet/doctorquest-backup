'use client'

import { useState, useEffect } from 'react'
import { useAuth as useSupabaseAuth } from './useAuth'
import { useAuthLocal } from './useAuthLocal'

// Detecta se deve usar autenticação local ou Supabase
const shouldUseLocalAuth = () => {
  // Usar local auth se:
  // 1. Estiver em desenvolvimento E
  // 2. Não tiver configuração completa do Supabase OU
  // 3. Houver uma flag específica para forçar modo local

  const isDev = process.env.NODE_ENV === 'development'
  const hasSupabaseConfig = !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
  const forceLocal = process.env.NEXT_PUBLIC_USE_LOCAL_AUTH === 'true'

  // Se forçar local, usar local
  if (forceLocal) return true

  // Se não estiver em dev, usar sempre Supabase
  if (!isDev) return false

  // Se estiver em dev mas não tiver config do Supabase, usar local
  if (!hasSupabaseConfig) return true

  // Por padrão em dev com config do Supabase, usar Supabase
  return false
}

export function useAuthUnified() {
  // Determine auth mode synchronously and store in ref to avoid re-renders
  const authMode = shouldUseLocalAuth() ? 'local' : 'supabase'
  const [initialized, setInitialized] = useState(false)

  // Only call the appropriate hook based on the determined mode
  const supabaseAuth = authMode === 'supabase' ? useSupabaseAuth() : null
  const localAuth = authMode === 'local' ? useAuthLocal() : null

  useEffect(() => {
    if (!initialized) {
      console.log(`[AUTH-UNIFIED] Using ${authMode} authentication mode`)
      setInitialized(true)
    }
  }, [authMode, initialized])

  // Ensure we don't show loading indefinitely for public pages
  useEffect(() => {
    const activeAuth = authMode === 'local' ? localAuth : supabaseAuth
    if (initialized && activeAuth?.initialized) {
      console.log(`[AUTH-UNIFIED] Auth system initialized with mode: ${authMode}`)
    }
  }, [initialized, localAuth?.initialized, supabaseAuth?.initialized, authMode])

  // Retorna o hook apropriado baseado no modo
  if (authMode === 'local' && localAuth) {
    console.log('[AUTH-UNIFIED] Returning local auth:', { hasUser: !!localAuth.user, loading: localAuth.loading })
    return {
      ...localAuth,
      authMode: 'local' as const,
      isTestMode: true,
    }
  } else if (authMode === 'supabase' && supabaseAuth && supabaseAuth.initialized !== undefined) {
    // Only return supabase auth if it has been properly initialized
    console.log('[AUTH-UNIFIED] Returning supabase auth:', {
      hasUser: !!supabaseAuth.user,
      loading: supabaseAuth.loading,
      initialized: supabaseAuth.initialized,
      userId: supabaseAuth.user?.id
    })
    return {
      ...supabaseAuth,
      authMode: 'supabase' as const,
      isTestMode: false,
    }
  }

  // Ainda não determinou o modo, retorna estado de loading
  console.log('[AUTH-UNIFIED] Falling back to loading state:', {
    authMode,
    hasSupabaseAuth: !!supabaseAuth,
    hasLocalAuth: !!localAuth,
    supabaseInitialized: supabaseAuth?.initialized,
    localInitialized: localAuth?.initialized
  })
  return {
    user: null,
    session: null,
    loading: true,
    error: null,
    initialized: false,
    authMode: null,
    isTestMode: false,
    signIn: async () => ({ success: false, error: 'Auth mode not determined' }),
    signInWithGoogle: async () => ({ success: false, error: 'Auth mode not determined' }),
    signUp: async () => ({ success: false, error: 'Auth mode not determined' }),
    signOut: async () => {},
    resetPassword: async () => ({ success: false, error: 'Auth mode not determined' }),
    updateProfile: async () => ({ success: false, error: 'Auth mode not determined' }),
    hasActiveSubscription: () => false,
    isTrialActive: () => false,
    refreshUser: () => Promise.resolve(),
  }
}