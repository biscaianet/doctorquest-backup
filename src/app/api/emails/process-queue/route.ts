import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Cliente Supabase com service role
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Template de email para boas-vindas
const getWelcomeEmailHtml = (data: any) => `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bem-vindo ao DoctorQuest</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #fff; }
        .header { background: linear-gradient(135deg, #1FB98A, #6C4FE6); color: white; padding: 40px 20px; text-align: center; }
        .header h1 { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
        .header p { font-size: 16px; opacity: 0.9; }
        .content { padding: 40px 30px; }
        .welcome-box { background: #f8fafc; border-radius: 12px; padding: 30px; margin: 30px 0; text-align: center; border-left: 4px solid #1FB98A; }
        .credentials { background: #fff; border: 2px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .credential-row { display: flex; justify-content: space-between; align-items: center; margin: 10px 0; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .credential-label { font-weight: 600; color: #64748b; }
        .credential-value { font-family: 'Monaco', monospace; background: #f1f5f9; padding: 8px 12px; border-radius: 6px; font-size: 14px; }
        .password-highlight { background: #fef3c7; color: #92400e; font-weight: bold; }
        .button { display: inline-block; background: linear-gradient(135deg, #1FB98A, #6C4FE6); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; margin: 20px 0; transition: transform 0.2s; }
        .button:hover { transform: translateY(-2px); }
        .plan-info { background: #ecfdf5; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .plan-info h3 { color: #065f46; margin-bottom: 10px; }
        .important-note { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .important-note h4 { color: #dc2626; margin-bottom: 10px; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; color: #64748b; font-size: 14px; }
        .footer a { color: #1FB98A; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Bem-vindo ao DoctorQuest!</h1>
            <p>Sua jornada na educação médica começa agora</p>
        </div>

        <div class="content">
            <div class="welcome-box">
                <h2>Olá, ${data.name}!</h2>
                <p>Parabéns! Seu pagamento foi confirmado e sua conta DoctorQuest está ativa.</p>
            </div>

            <div class="plan-info">
                <h3>📋 Detalhes da Sua Assinatura</h3>
                <p><strong>Plano:</strong> ${data.planName}</p>
                <p><strong>Válido até:</strong> ${new Date(data.subscriptionEndDate).toLocaleDateString('pt-BR')}</p>
            </div>

            <div class="credentials">
                <h3>🔑 Suas Credenciais de Acesso</h3>
                <div class="credential-row">
                    <span class="credential-label">Email:</span>
                    <span class="credential-value">${data.email}</span>
                </div>
                <div class="credential-row">
                    <span class="credential-label">Senha Temporária:</span>
                    <span class="credential-value password-highlight">${data.temporaryPassword}</span>
                </div>
            </div>

            <div class="important-note">
                <h4>⚠️ Importante</h4>
                <p>Esta é uma senha temporária gerada automaticamente. Recomendamos que você altere sua senha após o primeiro acesso para garantir a segurança da sua conta.</p>
            </div>

            <div style="text-align: center;">
                <a href="${data.loginUrl}" class="button">
                    🚀 Acessar Plataforma
                </a>
            </div>

            <div style="margin: 30px 0; padding: 20px; background: #f8fafc; border-radius: 8px;">
                <h3>🌟 O que você pode fazer agora:</h3>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Explorar mais de 50 cursos especializados</li>
                    <li>Resolver questões adaptativas personalizadas</li>
                    <li>Jogar o simulador de análise de imagens médicas</li>
                    <li>Acompanhar seu progresso e conquistas</li>
                    <li>Conectar-se com outros estudantes</li>
                </ul>
            </div>
        </div>

        <div class="footer">
            <p>
                <strong>DoctorQuest</strong><br>
                Transformando a educação médica através da tecnologia
            </p>
            <p style="margin-top: 15px;">
                Precisa de ajuda? <a href="mailto:suporte@doctorquest.com.br">Entre em contato</a>
            </p>
            <p style="margin-top: 10px; font-size: 12px; color: #9ca3af;">
                © 2024 DoctorQuest. Todos os direitos reservados.
            </p>
        </div>
    </div>
</body>
</html>
`

const getWelcomeEmailText = (data: any) => `
Bem-vindo ao DoctorQuest!

Olá ${data.name},

Parabéns! Seu pagamento foi confirmado e sua conta DoctorQuest está ativa.

DETALHES DA ASSINATURA:
- Plano: ${data.planName}
- Válido até: ${new Date(data.subscriptionEndDate).toLocaleDateString('pt-BR')}

SUAS CREDENCIAIS DE ACESSO:
- Email: ${data.email}
- Senha Temporária: ${data.temporaryPassword}

IMPORTANTE: Esta é uma senha temporária. Recomendamos alterar sua senha após o primeiro acesso.

Acesse a plataforma: ${data.loginUrl}

O QUE VOCÊ PODE FAZER:
- Explorar mais de 50 cursos especializados
- Resolver questões adaptativas personalizadas
- Jogar o simulador de análise de imagens médicas
- Acompanhar seu progresso e conquistas

Precisa de ajuda? Entre em contato: suporte@doctorquest.com.br

DoctorQuest - Transformando a educação médica através da tecnologia
© 2024 DoctorQuest. Todos os direitos reservados.
`

// Função para enviar email usando um provedor SMTP/API
async function sendEmail(emailData: any): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    // TODO: Implementar provedor de email específico
    // Exemplos de provedores que podem ser usados:

    // 1. RESEND (recomendado)
    if (process.env.RESEND_API_KEY) {
      return await sendEmailWithResend(emailData)
    }

    // 2. SENDGRID
    if (process.env.SENDGRID_API_KEY) {
      return await sendEmailWithSendGrid(emailData)
    }

    // 3. SMTP genérico (NodeMailer)
    if (process.env.SMTP_HOST) {
      return await sendEmailWithSMTP(emailData)
    }

    // 4. AWS SES
    if (process.env.AWS_SES_REGION) {
      return await sendEmailWithSES(emailData)
    }

    // Fallback: Log email (modo desenvolvimento)
    console.log('📧 EMAIL SERIA ENVIADO (Desenvolvimento):', {
      to: emailData.recipient_email,
      subject: emailData.subject,
      preview: emailData.template_data.temporaryPassword
    })

    return { success: true, messageId: 'dev-mode-' + Date.now() }

  } catch (error) {
    console.error('❌ Erro ao enviar email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }
  }
}

// Implementação com Resend (recomendado para projetos Next.js)
async function sendEmailWithResend(emailData: any): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY!)

    const result = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'DoctorQuest <noreply@doctorquest.com.br>',
      to: emailData.recipient_email,
      subject: emailData.subject,
      html: getWelcomeEmailHtml(emailData.template_data),
      text: getWelcomeEmailText(emailData.template_data)
    })

    return { success: true, messageId: result.data?.id }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Erro no Resend' }
  }
}

// Implementação com SendGrid (temporariamente desabilitada)
async function sendEmailWithSendGrid(emailData: any): Promise<{ success: boolean; messageId?: string; error?: string }> {
  return { success: false, error: 'SendGrid não configurado' }
  /* TODO: Reativar quando instalar @sendgrid/mail
  try {
    const sgMail = await import('@sendgrid/mail')
    sgMail.default.setApiKey(process.env.SENDGRID_API_KEY!)

    const msg = {
      to: emailData.recipient_email,
      from: process.env.EMAIL_FROM || 'noreply@doctorquest.com.br',
      subject: emailData.subject,
      html: getWelcomeEmailHtml(emailData.template_data),
      text: getWelcomeEmailText(emailData.template_data)
    }

    const result = await sgMail.default.send(msg)
    return { success: true, messageId: result[0].headers['x-message-id'] }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Erro no SendGrid' }
  }
  */
}

// Implementação com SMTP (NodeMailer) (temporariamente desabilitada)
async function sendEmailWithSMTP(emailData: any): Promise<{ success: boolean; messageId?: string; error?: string }> {
  return { success: false, error: 'NodeMailer não configurado' }
  /* TODO: Reativar quando instalar nodemailer
  try {
    const nodemailer = await import('nodemailer')

    const transporter = nodemailer.default.createTransporter({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })

    const result = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'DoctorQuest <noreply@doctorquest.com.br>',
      to: emailData.recipient_email,
      subject: emailData.subject,
      html: getWelcomeEmailHtml(emailData.template_data),
      text: getWelcomeEmailText(emailData.template_data)
    })

    return { success: true, messageId: result.messageId }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Erro no SMTP' }
  }
  */
}

// Implementação com AWS SES
async function sendEmailWithSES(emailData: any): Promise<{ success: boolean; messageId?: string; error?: string }> {
  return { success: false, error: 'AWS SES não implementado ainda' }
}

export async function POST(request: NextRequest) {
  try {
    console.log('📧 Processando fila de emails...')

    // Verificar autenticação (apenas service role ou cron job)
    const authHeader = request.headers.get('authorization')
    const cronSecret = request.headers.get('x-cron-secret')

    if (!cronSecret && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Acesso não autorizado' }, { status: 401 })
    }

    // Buscar emails pendentes (máximo 10 por vez)
    const { data: pendingEmails, error: fetchError } = await supabaseAdmin
      .from('email_queue')
      .select('*')
      .eq('status', 'pending')
      .lt('attempts', 3) // Apenas emails com menos de 3 tentativas
      .lte('scheduled_at', new Date().toISOString())
      .order('created_at', { ascending: true })
      .limit(10)

    if (fetchError) {
      console.error('❌ Erro ao buscar emails pendentes:', fetchError)
      return NextResponse.json({ error: 'Erro ao buscar emails' }, { status: 500 })
    }

    if (!pendingEmails || pendingEmails.length === 0) {
      console.log('✅ Nenhum email pendente na fila')
      return NextResponse.json({ processed: 0, message: 'Nenhum email pendente' })
    }

    console.log(`📬 Processando ${pendingEmails.length} emails...`)

    let processed = 0
    let failed = 0

    // Processar cada email
    for (const email of pendingEmails) {
      try {
        console.log(`📤 Enviando email ${email.id} para ${email.recipient_email}`)

        // Atualizar tentativas
        await supabaseAdmin
          .from('email_queue')
          .update({
            attempts: email.attempts + 1,
            updated_at: new Date().toISOString()
          })
          .eq('id', email.id)

        // Enviar email
        const result = await sendEmail(email)

        if (result.success) {
          // Marcar como enviado
          await supabaseAdmin
            .from('email_queue')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString(),
              error_message: null,
              updated_at: new Date().toISOString()
            })
            .eq('id', email.id)

          processed++
          console.log(`✅ Email enviado com sucesso: ${email.id}`)

        } else {
          // Marcar erro ou falha
          const newStatus = email.attempts + 1 >= 3 ? 'failed' : 'retry'

          await supabaseAdmin
            .from('email_queue')
            .update({
              status: newStatus,
              error_message: result.error,
              updated_at: new Date().toISOString()
            })
            .eq('id', email.id)

          failed++
          console.error(`❌ Falha ao enviar email ${email.id}:`, result.error)
        }

      } catch (error) {
        console.error(`❌ Erro ao processar email ${email.id}:`, error)

        // Marcar erro
        const newStatus = email.attempts + 1 >= 3 ? 'failed' : 'retry'

        await supabaseAdmin
          .from('email_queue')
          .update({
            status: newStatus,
            error_message: error instanceof Error ? error.message : 'Erro desconhecido',
            updated_at: new Date().toISOString()
          })
          .eq('id', email.id)

        failed++
      }

      // Aguardar um pouco entre os emails para evitar rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000))
    }

    console.log(`📊 Processamento concluído - Enviados: ${processed}, Falharam: ${failed}`)

    return NextResponse.json({
      processed,
      failed,
      total: pendingEmails.length,
      message: `Processados ${processed} emails com ${failed} falhas`
    })

  } catch (error) {
    console.error('❌ Erro no processamento da fila de emails:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        message: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}

// Endpoint para testar envio de email
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const test = searchParams.get('test')

    if (test === 'true') {
      // Enviar email de teste
      const testEmailData = {
        recipient_email: 'teste@exemplo.com',
        subject: 'Teste - DoctorQuest',
        template_data: {
          name: 'Usuário Teste',
          email: 'teste@exemplo.com',
          temporaryPassword: 'Teste123!',
          planName: 'Plano Anual',
          subscriptionEndDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
          loginUrl: 'https://doctorquest.com.br/auth/login'
        }
      }

      const result = await sendEmail(testEmailData)

      return NextResponse.json({
        test: true,
        result,
        html: getWelcomeEmailHtml(testEmailData.template_data)
      })
    }

    return NextResponse.json({ message: 'Email queue processor API' })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    )
  }
}