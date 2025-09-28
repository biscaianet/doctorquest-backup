# 🚀 Guia de Deploy no Vercel - DoctorQuest

## 📋 Pré-requisitos

- ✅ Conta no [Vercel](https://vercel.com)
- ✅ Conta no [Supabase](https://supabase.com)
- ✅ Conta no [Stripe](https://stripe.com)
- ✅ Repositório GitHub configurado

## 🔧 Passo 1: Configurar Vercel

### **1.1 Conectar Repositório**
```bash
# Instalar Vercel CLI (opcional)
npm i -g vercel

# Fazer login
vercel login

# Conectar projeto
vercel --prod
```

### **1.2 Configurar via Dashboard**
1. Acesse [vercel.com/dashboard](https://vercel.com/dashboard)
2. Clique em **"New Project"**
3. Conecte o repositório: `doctorquestapp/doctorquest`
4. Configure:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

## 🔐 Passo 2: Variáveis de Ambiente

### **2.1 Variáveis Obrigatórias**
No dashboard Vercel → Settings → Environment Variables:

```env
# Base URL (substituir pelo seu domínio)
NEXT_PUBLIC_BASE_URL=https://seu-dominio.vercel.app
NEXTAUTH_URL=https://seu-dominio.vercel.app
NEXTAUTH_SECRET=sua-chave-secreta-super-forte

# Supabase (obter no dashboard Supabase)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...

# Stripe (obter no dashboard Stripe)
STRIPE_SECRET_KEY=sk_live_... ou sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_... ou pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (opcional - Resend)
RESEND_API_KEY=re_...

# Desenvolvimento (produção = false)
NEXT_PUBLIC_USE_LOCAL_AUTH=false
```

### **2.2 Gerar NEXTAUTH_SECRET**
```bash
# Método 1: OpenSSL
openssl rand -base64 32

# Método 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 🗄️ Passo 3: Configurar Supabase

### **3.1 Criar Projeto Supabase**
1. Acesse [supabase.com](https://supabase.com)
2. Clique em **"Start your project"**
3. Crie uma nova organização/projeto
4. Escolha região: **South America (São Paulo)**

### **3.2 Executar Migration**
1. No Supabase Dashboard → SQL Editor
2. Cole o conteúdo de `database/migration-schema.sql`
3. Execute o script

### **3.3 Configurar RLS (Row Level Security)**
```sql
-- Executar no SQL Editor do Supabase
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE progresso_usuario ENABLE ROW LEVEL SECURITY;

-- Políticas básicas
CREATE POLICY "Users can read own data" ON usuarios
FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON usuarios
FOR UPDATE USING (auth.uid() = id);
```

### **3.4 Configurar Authentication**
1. Authentication → Settings
2. **Site URL**: `https://seu-dominio.vercel.app`
3. **Redirect URLs**:
   - `https://seu-dominio.vercel.app/auth/callback`
   - `https://seu-dominio.vercel.app/dashboard`

## 💳 Passo 4: Configurar Stripe

### **4.1 Configurar Webhooks**
1. Stripe Dashboard → Developers → Webhooks
2. **Endpoint URL**: `https://seu-dominio.vercel.app/api/stripe/webhook`
3. **Events to send**:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `invoice.payment_succeeded`
   - `customer.subscription.updated`

### **4.2 Configurar Produtos**
```javascript
// Executar no Stripe CLI ou Dashboard
stripe products create \
  --name "DoctorQuest - Assinatura Anual" \
  --description "Acesso completo por 12 meses"

stripe prices create \
  --product prod_xxxxxxxx \
  --unit-amount 149700 \
  --currency brl \
  --recurring[interval]=year
```

## 🌐 Passo 5: Deploy e Verificação

### **5.1 Deploy Automático**
```bash
# Commit e push para main
git add .
git commit -m "feat: production deployment config"
git push origin main
```

### **5.2 Deploy Manual (CLI)**
```bash
# Deploy direto
vercel --prod

# Deploy com configurações
vercel --prod --env NEXT_PUBLIC_BASE_URL=https://seu-dominio.vercel.app
```

### **5.3 Verificar Deploy**
1. ✅ Build sem erros
2. ✅ Páginas carregando corretamente
3. ✅ Autenticação funcionando
4. ✅ Checkout Stripe operacional
5. ✅ APIs respondendo

## 🔧 Passo 6: Configurações Avançadas

### **6.1 Domínio Customizado**
1. Vercel Dashboard → Settings → Domains
2. Adicionar domínio: `doctorquest.com.br`
3. Configurar DNS:
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

### **6.2 Headers de Segurança**
O arquivo `vercel.json` já inclui:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy configurado

### **6.3 Performance**
```json
// next.config.js
const nextConfig = {
  images: {
    domains: ['seu-dominio.vercel.app'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
}
```

## 📊 Passo 7: Monitoramento

### **7.1 Analytics Vercel**
1. Vercel Dashboard → Analytics
2. Ativar Web Vitals
3. Configurar alertas

### **7.2 Logs e Debug**
```bash
# Ver logs em tempo real
vercel logs https://seu-dominio.vercel.app

# Ver logs específicos
vercel logs --follow
```

### **7.3 Supabase Analytics**
1. Supabase Dashboard → Reports
2. Monitorar:
   - API calls
   - Database performance
   - Authentication events

## 🚨 Troubleshooting

### **Erro: Build Failed**
```bash
# Verificar build local
npm run build
npm run lint
npm run type-check
```

### **Erro: 500 Internal Server Error**
1. Verificar logs no Vercel Dashboard
2. Checar variáveis de ambiente
3. Verificar APIs externas (Supabase, Stripe)

### **Erro: Stripe Webhook**
1. Verificar endpoint URL
2. Checar STRIPE_WEBHOOK_SECRET
3. Testar com `stripe listen --forward-to localhost:3000/api/stripe/webhook`

### **Erro: Supabase Connection**
1. Verificar URLs e keys
2. Checar RLS policies
3. Verificar CORS settings

## ✅ Checklist Final

- [ ] ✅ Projeto buildando sem erros
- [ ] ✅ Todas as variáveis de ambiente configuradas
- [ ] ✅ Supabase database migrado
- [ ] ✅ Stripe webhooks configurados
- [ ] ✅ Domínio customizado (opcional)
- [ ] ✅ SSL ativo
- [ ] ✅ Analytics configurado
- [ ] ✅ Backups automáticos
- [ ] ✅ Monitoramento ativo

## 🔗 Links Úteis

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard)
- [Stripe Dashboard](https://dashboard.stripe.com)
- [Next.js Deploy Docs](https://nextjs.org/docs/deployment)
- [Vercel CLI Docs](https://vercel.com/docs/cli)

---

🎯 **Resultado**: Aplicação DoctorQuest rodando em produção com segurança e performance otimizadas.