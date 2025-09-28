'use client'

import React, { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function TestConnectionPage() {
  const [status, setStatus] = useState<{
    env: boolean
    connection: boolean
    auth: boolean
    error?: string
  }>({
    env: false,
    connection: false,
    auth: false
  })

  const testConnection = async () => {
    try {
      // Test 1: Environment Variables
      const hasEnv = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

      // Test 2: Supabase Connection
      const supabase = createClient()
      let hasConnection = false
      let hasAuth = false

      try {
        // Test basic connection
        const { data, error } = await supabase.auth.getSession()
        hasConnection = true
        hasAuth = !error

        setStatus({
          env: hasEnv,
          connection: hasConnection,
          auth: hasAuth
        })
      } catch (error: any) {
        setStatus({
          env: hasEnv,
          connection: false,
          auth: false,
          error: error.message
        })
      }
    } catch (error: any) {
      setStatus({
        env: false,
        connection: false,
        auth: false,
        error: error.message
      })
    }
  }

  const testRegistration = async () => {
    const supabase = createClient()
    const testEmail = `test-${Date.now()}@example.com`

    try {
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: 'TestPassword123!',
        options: {
          data: { name: 'Test User' }
        }
      })

      alert(`Test registration: ${error ? 'FAILED - ' + error.message : 'SUCCESS'}`)
      console.log('Test registration result:', { data, error })
    } catch (error) {
      alert('Test registration FAILED: ' + error)
      console.error('Test registration error:', error)
    }
  }

  useEffect(() => {
    testConnection()
  }, [])

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-black">Teste de Conexão Supabase</h1>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-black mb-4">Status da Configuração</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-black">Variáveis de Ambiente:</span>
              <span className={`px-2 py-1 rounded text-sm ${status.env ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {status.env ? 'OK' : 'ERRO'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-black">Conexão Supabase:</span>
              <span className={`px-2 py-1 rounded text-sm ${status.connection ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {status.connection ? 'OK' : 'ERRO'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-black">Auth Service:</span>
              <span className={`px-2 py-1 rounded text-sm ${status.auth ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {status.auth ? 'OK' : 'ERRO'}
              </span>
            </div>
          </div>

          {status.error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
              <p className="text-red-800 text-sm font-medium">Erro:</p>
              <p className="text-red-700 text-sm">{status.error}</p>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <Button onClick={testConnection} className="w-full">
              Testar Conexão Novamente
            </Button>
            <Button onClick={testRegistration} variant="outline" className="w-full">
              Testar Registro
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-black mb-4">Informações de Debug</h2>
          <div className="space-y-2 text-sm">
            <div className="text-black">
              <strong>URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL || 'Não definida'}
            </div>
            <div className="text-black">
              <strong>Key Length:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0} caracteres
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}