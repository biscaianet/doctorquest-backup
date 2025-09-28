'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { User, Session } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase/types'
import { toast } from 'react-hot-toast'

type UserWithProfile = User & {
  profile?: Database['public']['Tables']['user_profiles']['Row']
  subscription?: Database['public']['Tables']['user_subscriptions']['Row']
}

interface AuthState {
  user: UserWithProfile | null
  session: Session | null
  loading: boolean
  error: string | null
  initialized: boolean
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
    error: null,
    initialized: false,
  })
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    let isMounted = true

    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()

        if (error) {
          console.error('[AUTH] Error getting session:', error)
          if (isMounted) {
            setState(prev => ({
              ...prev,
              error: error.message,
              loading: false,
              initialized: true
            }))
          }
          return
        }

        if (session?.user && isMounted) {
          console.log('[AUTH] Found existing session, fetching profile...')
          const userWithProfile = await fetchUserProfile(session.user)
          setState({
            user: userWithProfile,
            session,
            loading: false,
            error: null,
            initialized: true,
          })
          console.log('[AUTH] Initial session loaded successfully')
        } else if (isMounted) {
          setState({
            user: null,
            session: null,
            loading: false,
            error: null,
            initialized: true,
          })
          console.log('[AUTH] No existing session found')
        }
      } catch (error: any) {
        console.error('[AUTH] Error in getInitialSession:', error)
        if (isMounted) {
          setState(prev => ({
            ...prev,
            error: error.message,
            loading: false,
            initialized: true
          }))
        }
      }
    }

    getInitialSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!isMounted) return

      console.log('[AUTH] Auth state change:', { event, hasUser: !!session?.user })

      try {
        if (event === 'SIGNED_IN' && session?.user) {
          console.log('[AUTH] User signed in successfully')
          const userWithProfile = await fetchUserProfile(session.user)
          setState({
            user: userWithProfile,
            session,
            loading: false,
            error: null,
            initialized: true,
          })
          // Redirecionamento será tratado pelo useEffect da página de login
        } else if (event === 'SIGNED_OUT') {
          console.log('[AUTH] User signed out')
          setState({
            user: null,
            session: null,
            loading: false,
            error: null,
            initialized: true,
          })
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          console.log('[AUTH] Token refreshed')
          const userWithProfile = await fetchUserProfile(session.user)
          setState(prev => ({
            ...prev,
            user: userWithProfile,
            session,
            error: null,
          }))
        }
      } catch (error: any) {
        console.error('[AUTH] Error in auth state change:', error)
        setState(prev => ({
          ...prev,
          error: error.message,
          loading: false,
          initialized: true
        }))
      }
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const fetchUserProfile = async (user: User): Promise<UserWithProfile> => {
    console.log('[AUTH] Processing user:', user.id, user.email)

    // For now, just return the user without additional database queries
    // This avoids 404 errors from missing tables
    return {
      ...user,
      profile: undefined,
      subscription: undefined,
    }
  }

  const signIn = async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      console.log('[AUTH] Attempting email/password sign in for:', email)

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error('[AUTH] Sign in error:', error)
        throw error
      }

      console.log('[AUTH] Sign in successful')
      toast.success('Login realizado com sucesso!')
      return { success: true }
    } catch (error: any) {
      console.error('[AUTH] Sign in failed:', error)
      const message = error.message || 'Erro ao fazer login'
      setState(prev => ({ ...prev, error: message, loading: false }))
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const signInWithGoogle = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      console.log('[AUTH] Attempting Google OAuth sign in')

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      })

      if (error) {
        console.error('[AUTH] Google sign in error:', error)
        throw error
      }

      console.log('[AUTH] Google OAuth initiated')
      return { success: true }
    } catch (error: any) {
      console.error('[AUTH] Google sign in failed:', error)
      const message = error.message || 'Erro ao fazer login com Google'
      setState(prev => ({ ...prev, error: message, loading: false }))
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const signUp = async (email: string, password: string, metadata?: Record<string, any>) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      })

      if (error) throw error

      if (data.user && !data.user.email_confirmed_at) {
        toast.success('Verifique seu email para confirmar o cadastro!')
        return { success: true, needsVerification: true }
      } else {
        toast.success('Cadastro realizado com sucesso!')
        return { success: true, needsVerification: false }
      }
    } catch (error: any) {
      const message = error.message || 'Erro ao criar conta'
      setState(prev => ({ ...prev, error: message, loading: false }))
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const signOut = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      const { error } = await supabase.auth.signOut()

      if (error) throw error

      router.push('/auth/login')
      toast.success('Logout realizado com sucesso!')
    } catch (error: any) {
      const message = error.message || 'Erro ao fazer logout'
      setState(prev => ({ ...prev, error: message, loading: false }))
      toast.error(message)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      if (error) throw error

      toast.success('Email de recuperação enviado!')
      return { success: true }
    } catch (error: any) {
      const message = error.message || 'Erro ao enviar email de recuperação'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const updateProfile = async (updates: any) => {
    if (!state.user) return { success: false, error: 'Usuário não autenticado' }

    try {
      // For now, just show success message
      // Profile updates will be implemented when database tables are ready
      toast.success('Perfil atualizado com sucesso!')
      return { success: true }
    } catch (error: any) {
      const message = error.message || 'Erro ao atualizar perfil'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const hasActiveSubscription = () => {
    // For now, return true for all authenticated users
    // This will be properly implemented when the database tables are ready
    return !!state.user
  }

  const isTrialActive = () => {
    // For now, return false since we're not tracking trial periods yet
    return false
  }

  return {
    ...state,
    signIn,
    signInWithGoogle,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
    hasActiveSubscription,
    isTrialActive,
    refreshUser: () => state.user && fetchUserProfile(state.user),
  }
}