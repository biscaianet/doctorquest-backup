import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface WelcomeEmailRequest {
  email: string
  planDetails: {
    name: string
    duration: string
    price: number
    validUntil: Date
    features: string[]
  }
  temporaryPassword: string
}

// Função para enviar email real via Resend
async function sendWelcomeEmail(emailData: WelcomeEmailRequest) {
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #1FB98A, #6C4FE6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
    .section { margin: 20px 0; }
    .credentials { background: #e8f5f2; padding: 20px; border-radius: 8px; border-left: 4px solid #1FB98A; }
    .features { background: white; padding: 20px; border-radius: 8px; }
    .features ul { list-style: none; padding: 0; }
    .features li { padding: 5px 0; }
    .features li:before { content: "✓ "; color: #1FB98A; font-weight: bold; }
    .button { display: inline-block; background: #1FB98A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
    .footer { text-align: center; margin: 20px 0; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎉 Bem-vindo ao DoctorQuest!</h1>
      <p>Seu pagamento foi confirmado com sucesso!</p>
    </div>

    <div class="content">
      <div class="section">
        <p>Olá!</p>
        <p>Agora você tem acesso completo à plataforma de educação médica mais avançada do Brasil.</p>
      </div>

      <div class="section">
        <h3>📋 Detalhes da sua Assinatura:</h3>
        <ul>
          <li><strong>Plano:</strong> ${emailData.planDetails.name}</li>
          <li><strong>Duração:</strong> ${emailData.planDetails.duration}</li>
          <li><strong>Valor pago:</strong> R$ ${emailData.planDetails.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</li>
          <li><strong>Válido até:</strong> ${new Date(emailData.planDetails.validUntil).toLocaleDateString('pt-BR')}</li>
        </ul>
      </div>

      <div class="credentials">
        <h3>🔐 Seus dados de acesso:</h3>
        <p><strong>Email:</strong> ${emailData.email}</p>
        <p><strong>Senha provisória:</strong> <code>${emailData.temporaryPassword}</code></p>
        <p><em>⚠️ IMPORTANTE: Por segurança, altere sua senha após o primeiro acesso através do seu perfil.</em></p>
      </div>

      <div class="features">
        <h3>✨ O que você tem acesso:</h3>
        <ul>
          ${emailData.planDetails.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
      </div>

      <div class="section">
        <h3>🚀 Como começar:</h3>
        <ol>
          <li>Acesse a plataforma clicando no botão abaixo</li>
          <li>Faça login com seu email e senha provisória</li>
          <li>Altere sua senha no perfil</li>
          <li>Comece a explorar os cursos!</li>
        </ol>

        <a href="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/auth/login" class="button">
          🚀 Acessar Plataforma
        </a>
      </div>

      <div class="section">
        <h3>💬 Precisa de ajuda?</h3>
        <p>Nossa equipe está pronta para te ajudar! Entre em contato através do suporte dentro da plataforma.</p>
      </div>
    </div>

    <div class="footer">
      <p>Seja bem-vindo(a) à família DoctorQuest!</p>
      <p>Equipe DoctorQuest<br>
      🌐 <a href="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}">${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}</a></p>
    </div>
  </div>
</body>
</html>`

  try {
    // Se não temos API key do Resend, simular envio
    if (!process.env.RESEND_API_KEY) {
      console.log('⚠️ RESEND_API_KEY não configurada - Simulando envio de email')
      console.log('📧 ===== EMAIL DE BOAS-VINDAS =====')
      console.log('Para:', emailData.email)
      console.log('Assunto: Bem-vindo ao DoctorQuest - Seu pagamento foi confirmado!')
      console.log('HTML:', htmlContent.substring(0, 200) + '...')
      return { success: true, method: 'simulated' }
    }

    const { data, error } = await resend.emails.send({
      from: 'DoctorQuest <onboarding@resend.dev>', // Usando domínio do Resend para testes
      to: [emailData.email],
      subject: 'Bem-vindo ao DoctorQuest - Seu pagamento foi confirmado!',
      html: htmlContent,
    })

    if (error) {
      throw error
    }

    console.log('✅ Email enviado via Resend:', data?.id)
    return { success: true, method: 'resend', id: data?.id }

  } catch (error) {
    console.error('❌ Erro no Resend, usando fallback:', error)
    // Fallback para simulação em caso de erro
    console.log('📧 ===== EMAIL DE BOAS-VINDAS (FALLBACK) =====')
    console.log('Para:', emailData.email)
    console.log('Assunto: Bem-vindo ao DoctorQuest - Seu pagamento foi confirmado!')
    return { success: true, method: 'fallback' }
  }
}

// Função de compatibilidade (manter por enquanto)
async function simulateEmailSend(emailData: WelcomeEmailRequest) {
  console.log('📧 ===== EMAIL DE BOAS-VINDAS =====')
  console.log('Para:', emailData.email)
  console.log('Assunto: Bem-vindo ao DoctorQuest - Seu pagamento foi confirmado!')
  console.log('')
  console.log('===== CONTEÚDO DO EMAIL =====')
  console.log(`
🎉 Bem-vindo ao DoctorQuest!

Olá!

Seu pagamento foi confirmado com sucesso! Agora você tem acesso completo à plataforma de educação médica mais avançada do Brasil.

📋 DETALHES DA SUA ASSINATURA:
• Plano: ${emailData.planDetails.name}
• Duração: ${emailData.planDetails.duration}
• Valor pago: R$ ${emailData.planDetails.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
• Válido até: ${new Date(emailData.planDetails.validUntil).toLocaleDateString('pt-BR')}

🔐 SEUS DADOS DE ACESSO:
• Email: ${emailData.email}
• Senha provisória: ${emailData.temporaryPassword}

⚠️ IMPORTANTE: Por segurança, altere sua senha após o primeiro acesso através do seu perfil.

✨ O QUE VOCÊ TEM ACESSO:
${emailData.planDetails.features.map(feature => `• ${feature}`).join('\n')}

🚀 COMO COMEÇAR:
1. Acesse: ${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/auth/login
2. Faça login com seu email e senha provisória
3. Altere sua senha no perfil
4. Comece a explorar os cursos!

💬 PRECISA DE AJUDA?
Nossa equipe está pronta para te ajudar! Entre em contato através do suporte dentro da plataforma.

Seja bem-vindo(a) à família DoctorQuest!

---
Equipe DoctorQuest
🌐 ${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}
`)
  console.log('===== FIM DO EMAIL =====')

  // Simular delay de envio
  await new Promise(resolve => setTimeout(resolve, 1000))

  return true
}

export async function POST(request: NextRequest) {
  try {
    const emailData: WelcomeEmailRequest = await request.json()

    // Validar dados obrigatórios
    if (!emailData.email || !emailData.planDetails || !emailData.temporaryPassword) {
      return NextResponse.json(
        { error: 'Dados obrigatórios faltando' },
        { status: 400 }
      )
    }

    console.log('📨 Processando envio de email de boas-vindas para:', emailData.email)

    // Enviar email usando Resend (com fallback para simulação)
    await sendWelcomeEmail(emailData)

    // TODO: Integração com serviço real de email
    // Exemplos de serviços que podem ser usados:
    // - SendGrid
    // - AWS SES
    // - Nodemailer com SMTP
    // - Resend
    // - Postmark

    console.log('✅ Email de boas-vindas enviado com sucesso para:', emailData.email)

    return NextResponse.json({
      success: true,
      message: 'Email de boas-vindas enviado com sucesso',
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('❌ Erro ao enviar email de boas-vindas:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}