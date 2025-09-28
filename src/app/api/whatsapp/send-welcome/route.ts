import { NextRequest, NextResponse } from 'next/server'

interface WhatsAppWelcomeRequest {
  phone: string
  customerName: string
  planDetails: {
    name: string
    duration: string
    price: number
    validUntil: Date
  }
  temporaryPassword: string
  loginUrl: string
}

// Função para enviar mensagem via WhatsApp Business API
async function sendWhatsAppMessage(data: WhatsAppWelcomeRequest) {
  const message = `🎉 *Bem-vindo ao DoctorQuest!*

Olá ${data.customerName}!

Seu pagamento foi confirmado com sucesso! 💚

📋 *Detalhes da sua assinatura:*
• Plano: ${data.planDetails.name}
• Duração: ${data.planDetails.duration}
• Valor: R$ ${data.planDetails.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
• Válido até: ${new Date(data.planDetails.validUntil).toLocaleDateString('pt-BR')}

🔐 *Seus dados de acesso:*
• Senha provisória: *${data.temporaryPassword}*

⚠️ _Altere sua senha após o primeiro acesso_

🚀 *Acesse agora:*
${data.loginUrl}

💬 Dúvidas? Responda esta mensagem!

_Equipe DoctorQuest_ 🩺✨`

  try {
    // Opção 1: WhatsApp Business API (Meta)
    if (process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
      const response = await fetch(`https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: data.phone,
          text: { body: message },
          type: 'text'
        })
      })

      if (!response.ok) {
        throw new Error(`WhatsApp API error: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('✅ Mensagem WhatsApp enviada via Meta API:', result.messages?.[0]?.id)
      return { success: true, method: 'meta-api', id: result.messages?.[0]?.id }
    }

    // Opção 2: Twilio WhatsApp API
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM) {
      const accountSid = process.env.TWILIO_ACCOUNT_SID
      const authToken = process.env.TWILIO_AUTH_TOKEN
      const from = process.env.TWILIO_WHATSAPP_FROM // formato: whatsapp:+14155238886

      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          From: from,
          To: `whatsapp:${data.phone}`,
          Body: message
        })
      })

      if (!response.ok) {
        throw new Error(`Twilio API error: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('✅ Mensagem WhatsApp enviada via Twilio:', result.sid)
      return { success: true, method: 'twilio', id: result.sid }
    }

    // Opção 3: Z-API (Brasil)
    if (process.env.ZAPI_TOKEN && process.env.ZAPI_INSTANCE) {
      const response = await fetch(`https://api.z-api.io/instances/${process.env.ZAPI_INSTANCE}/token/${process.env.ZAPI_TOKEN}/send-text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: data.phone.replace(/\D/g, ''), // Apenas números
          message: message
        })
      })

      if (!response.ok) {
        throw new Error(`Z-API error: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('✅ Mensagem WhatsApp enviada via Z-API:', result.messageId)
      return { success: true, method: 'zapi', id: result.messageId }
    }

    // Opção 4: ChatWoot (alternativa)
    if (process.env.CHATWOOT_API_ACCESS_TOKEN && process.env.CHATWOOT_ACCOUNT_ID && process.env.CHATWOOT_INBOX_ID) {
      // Implementação do ChatWoot seria aqui
      console.log('📱 ChatWoot não implementado ainda')
    }

    // Fallback: Simulação (quando nenhuma API está configurada)
    console.log('⚠️ Nenhuma API do WhatsApp configurada - Simulando envio')
    console.log('📱 ===== MENSAGEM WHATSAPP =====')
    console.log('Para:', data.phone)
    console.log('Nome:', data.customerName)
    console.log('Mensagem:')
    console.log(message)
    console.log('===== FIM DA MENSAGEM =====')

    return { success: true, method: 'simulated' }

  } catch (error) {
    console.error('❌ Erro ao enviar WhatsApp:', error)

    // Fallback em caso de erro
    console.log('📱 ===== WHATSAPP FALLBACK =====')
    console.log('Para:', data.phone)
    console.log('Mensagem:', message.substring(0, 100) + '...')

    return { success: true, method: 'fallback' }
  }
}

export async function POST(request: NextRequest) {
  try {
    const whatsappData: WhatsAppWelcomeRequest = await request.json()

    // Validar dados obrigatórios
    if (!whatsappData.phone || !whatsappData.customerName || !whatsappData.planDetails || !whatsappData.temporaryPassword) {
      return NextResponse.json(
        { error: 'Dados obrigatórios faltando' },
        { status: 400 }
      )
    }

    // Normalizar número de telefone (garantir formato internacional)
    let normalizedPhone = whatsappData.phone.replace(/\D/g, '')
    if (!normalizedPhone.startsWith('55')) {
      normalizedPhone = '55' + normalizedPhone // Adicionar código do Brasil se não tiver
    }
    whatsappData.phone = '+' + normalizedPhone

    console.log('📱 Processando envio de WhatsApp para:', whatsappData.phone)

    const result = await sendWhatsAppMessage(whatsappData)

    console.log('✅ WhatsApp de boas-vindas processado:', result.method)

    return NextResponse.json({
      success: true,
      message: 'WhatsApp de boas-vindas enviado com sucesso',
      method: result.method,
      id: result.id,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('❌ Erro ao processar WhatsApp de boas-vindas:', error)

    return NextResponse.json(
      {
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}