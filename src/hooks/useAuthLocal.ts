'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

interface AuthState {
  user: { id: string; email: string; name: string } | null
  loading: boolean
  error: string | null
  initialized: boolean
}

// Usuários de teste - carregados de variáveis de ambiente em desenvolvimento
const TEST_USERS = process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_TEST_MODE === 'true'
  ? [
      { id: '1', email: process.env.TEST_USER_1_EMAIL || '', password: process.env.TEST_USER_1_PASS || '', name: 'Test User 1' },
      { id: '2', email: process.env.TEST_USER_2_EMAIL || '', password: process.env.TEST_USER_2_PASS || '', name: 'Test User 2' }
    ].filter(u => u.email && u.password)
  : []

export function useAuthLocal() {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
    initialized: false,
  })
  const router = useRouter()

  useEffect(() => {
    // Verificar se há sessão local salva em localStorage e cookies
    const savedUser = localStorage.getItem('doctorquest_test_user')
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        setState({
          user,
          loading: false,
          error: null,
          initialized: true,
        })

        // Também definir cookie para o middleware
        document.cookie = `doctorquest_test_session=${user.id}; path=/; max-age=${30 * 24 * 60 * 60}` // 30 dias

        console.log('[AUTH-LOCAL] Restored session for:', user.email)
      } catch (error) {
        localStorage.removeItem('doctorquest_test_user')
        // Remover cookie também
        document.cookie = 'doctorquest_test_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
        setState({
          user: null,
          loading: false,
          error: null,
          initialized: true,
        })
      }
    } else {
      setState({
        user: null,
        loading: false,
        error: null,
        initialized: true,
      })
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 500))

    try {
      console.log('[AUTH-LOCAL] Attempting login for:', email)

      // Verificar credenciais nos usuários de teste
      const user = TEST_USERS.find(u => u.email === email && u.password === password)

      if (!user) {
        throw new Error('Email ou senha incorretos')
      }

      const userSession = {
        id: user.id,
        email: user.email,
        name: user.name
      }

      // Salvar sessão localmente
      localStorage.setItem('doctorquest_test_user', JSON.stringify(userSession))

      // Também definir cookie para o middleware
      document.cookie = `doctorquest_test_session=${userSession.id}; path=/; max-age=${30 * 24 * 60 * 60}` // 30 dias

      setState({
        user: userSession,
        loading: false,
        error: null,
        initialized: true,
      })

      console.log('[AUTH-LOCAL] Login successful for:', email)
      toast.success('Login realizado com sucesso!')

      // Redirecionar para dashboard
      setTimeout(() => {
        router.push('/dashboard')
      }, 100)

      return { success: true }
    } catch (error: any) {
      console.error('[AUTH-LOCAL] Login failed:', error)
      const message = error.message || 'Erro ao fazer login'
      setState(prev => ({ ...prev, error: message, loading: false }))
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const signInWithGoogle = async () => {
    toast('Login com Google não disponível no modo de teste')
    return { success: false, error: 'Google login not available in test mode' }
  }

  const signUp = async (email: string, password: string, metadata?: Record<string, any>) => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // No modo de teste, simular registro
      await new Promise(resolve => setTimeout(resolve, 500))

      toast.success('Cadastro simulado! Use um dos logins de teste.')
      setState(prev => ({ ...prev, loading: false }))

      return { success: true, needsVerification: false }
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
      localStorage.removeItem('doctorquest_test_user')

      // Remover cookie também
      document.cookie = 'doctorquest_test_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'

      setState({
        user: null,
        loading: false,
        error: null,
        initialized: true,
      })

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
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Email de recuperação enviado! (simulado)')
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
      toast.success('Perfil atualizado com sucesso! (simulado)')
      return { success: true }
    } catch (error: any) {
      const message = error.message || 'Erro ao atualizar perfil'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const hasActiveSubscription = () => {
    // No modo de teste, simular subscription ativa
    return !!state.user
  }

  const isTrialActive = () => {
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
    refreshUser: () => Promise.resolve(),
  }
}