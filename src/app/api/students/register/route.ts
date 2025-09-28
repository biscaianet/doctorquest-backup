import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

// Configuração do Supabase com Service Role Key para operações administrativas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Development mode without Supabase
const forceLocalAuth = process.env.NEXT_PUBLIC_USE_LOCAL_AUTH === 'true'
const isDevelopmentWithoutSupabase = forceLocalAuth || !supabaseUrl || !supabaseServiceKey || supabaseUrl === 'your_supabase_url_here'

if (isDevelopmentWithoutSupabase) {
  console.log('🔧 Modo desenvolvimento: Supabase não configurado, usando sistema simulado')
}

// Cliente Supabase com service role para criação de usuários (apenas se configurado)
const supabaseAdmin = !isDevelopmentWithoutSupabase ? createClient(supabaseUrl!, supabaseServiceKey!, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
}) : null

// Função para gerar senha temporária segura
function generateTemporaryPassword(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let password = ''

  // Garantir pelo menos: 1 maiúscula, 1 minúscula, 1 número
  password += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)]
  password += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)]
  password += '23456789'[Math.floor(Math.random() * 8)]

  // Completar com 5 caracteres aleatórios
  for (let i = 0; i < 5; i++) {
    password += chars[Math.floor(Math.random() * chars.length)]
  }

  // Embaralhar a senha
  return password.split('').sort(() => 0.5 - Math.random()).join('')
}

// Função para validar email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Função para validar telefone brasileiro
function isValidPhone(phone: string): boolean {
  const cleanPhone = phone.replace(/\D/g, '')
  return cleanPhone.length >= 10 && cleanPhone.length <= 11
}

interface RegisterRequestBody {
  name: string
  email: string
  phone: string
  planId: 'annual' | 'triennial'
}

export async function POST(request: NextRequest) {
  try {
    console.log('🎓 Iniciando registro de aluno...')

    const body: RegisterRequestBody = await request.json()
    const { name, email, phone, planId } = body

    // Validações básicas
    if (!name || !email || !phone || !planId) {
      return NextResponse.json(
        { error: 'Dados obrigatórios faltando', message: 'Nome, email, telefone e plano são obrigatórios' },
        { status: 400 }
      )
    }

    // Validações de formato
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Email inválido', message: 'Formato de email inválido' },
        { status: 400 }
      )
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: 'Telefone inválido', message: 'Formato de telefone inválido' },
        { status: 400 }
      )
    }

    if (!['annual', 'triennial'].includes(planId)) {
      return NextResponse.json(
        { error: 'Plano inválido', message: 'Plano deve ser annual ou triennial' },
        { status: 400 }
      )
    }

    console.log('📋 Dados validados:', { name, email, phone: phone.replace(/\d/g, '*'), planId })

    // MODO DESENVOLVIMENTO - Sistema simulado sem Supabase
    if (isDevelopmentWithoutSupabase) {
      console.log('🔧 Modo desenvolvimento: Simulando criação de usuário')

      // Gerar dados simulados
      const temporaryPassword = generateTemporaryPassword()
      const mockUserId = crypto.randomUUID()

      const studentData = {
        id: mockUserId,
        name,
        email,
        phone,
        planId,
        temporaryPassword,
        status: 'pending_payment',
        createdAt: new Date().toISOString(),
        isSimulated: true
      }

      console.log('✅ Usuário simulado criado:', mockUserId)
      return NextResponse.json(studentData, { status: 201 })
    }

    // Verificar se email já existe
    const { data: existingUser, error: checkError } = await supabaseAdmin!.auth.admin.listUsers()

    if (checkError) {
      console.error('Erro ao verificar usuários existentes:', checkError)
      return NextResponse.json(
        { error: 'Erro interno do servidor', message: 'Erro ao verificar dados' },
        { status: 500 }
      )
    }

    const emailExists = existingUser.users.some(user => user.email === email)
    if (emailExists) {
      return NextResponse.json(
        { error: 'Email já existe', message: 'Este email já está cadastrado' },
        { status: 409 }
      )
    }

    // Gerar senha temporária
    const temporaryPassword = generateTemporaryPassword()
    console.log('🔐 Senha temporária gerada')

    // Criar usuário no Supabase Auth
    const { data: authData, error: authError } = await supabaseAdmin!.auth.admin.createUser({
      email,
      password: temporaryPassword,
      email_confirm: true, // Confirmar email automaticamente
      user_metadata: {
        name,
        phone,
        plan_id: planId,
        registration_source: 'subscription',
        registration_date: new Date().toISOString(),
        status: 'pending_payment'
      }
    })

    if (authError) {
      console.error('Erro ao criar usuário:', authError)
      return NextResponse.json(
        { error: 'Erro ao criar usuário', message: authError.message },
        { status: 500 }
      )
    }

    console.log('👤 Usuário criado no Auth:', authData.user?.id)

    // Criar perfil do usuário
    const { error: profileError } = await supabaseAdmin!
      .from('user_profiles')
      .insert({
        user_id: authData.user.id,
        name,
        phone,
        specialty: null,
        registration_source: 'subscription'
      })

    if (profileError) {
      console.error('Erro ao criar perfil:', profileError)

      // Limpar usuário criado se houve erro no perfil
      await supabaseAdmin!.auth.admin.deleteUser(authData.user.id)

      return NextResponse.json(
        { error: 'Erro ao criar perfil', message: 'Erro interno do servidor' },
        { status: 500 }
      )
    }

    // Criar registro de assinatura (inicialmente como pending)
    const planDetails = {
      annual: { duration_months: 12, price: 297 },
      triennial: { duration_months: 36, price: 597 }
    }

    const { error: subscriptionError } = await supabaseAdmin!
      .from('user_subscriptions')
      .insert({
        user_id: authData.user.id,
        plan_id: planId,
        status: 'pending_payment',
        duration_months: planDetails[planId].duration_months,
        price: planDetails[planId].price,
        phone,
        temporary_password: temporaryPassword, // Armazenar temporariamente para envio de email
        created_at: new Date().toISOString()
      })

    if (subscriptionError) {
      console.error('Erro ao criar assinatura:', subscriptionError)

      // Limpar dados criados se houve erro
      await supabaseAdmin!.auth.admin.deleteUser(authData.user.id)

      return NextResponse.json(
        { error: 'Erro ao criar assinatura', message: 'Erro interno do servidor' },
        { status: 500 }
      )
    }

    console.log('✅ Aluno registrado com sucesso:', authData.user.id)

    // Retornar dados do aluno registrado
    const studentData = {
      id: authData.user.id,
      name,
      email,
      phone,
      planId,
      temporaryPassword,
      status: 'pending_payment',
      createdAt: new Date().toISOString()
    }

    return NextResponse.json(studentData, { status: 201 })

  } catch (error) {
    console.error('❌ Erro no registro de aluno:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}