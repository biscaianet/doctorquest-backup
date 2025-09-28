# 🚀 Guia de Deploy Vercel - Processo de Sucesso

## 📋 Resumo Executivo
Este guia documenta o processo otimizado para deploy do projeto DoctorQuest no Vercel, baseado na configuração existente e melhores práticas para aplicações Next.js.

## 🏗️ Configuração Atual

### Informações do Projeto
- **Framework**: Next.js 14.2.32
- **Repositório**: https://github.com/biscaianet/doctorquest.git
- **Branch principal**: master
- **Região preferida**: gru1 (São Paulo, Brasil)

### Arquivos de Configuração
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "npm install",
  "regions": ["gru1"],
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30
    }
  }
}
```

## ✅ Processo de Deploy Bem-Sucedido

### 1. Pré-requisitos
```bash
# Verificações obrigatórias antes do deploy
✅ Node.js 18+ instalado
✅ Git configurado e autenticado
✅ Build local funcionando (npm run build)
✅ Variáveis de ambiente definidas
✅ Conta Vercel autenticada
```

### 2. Variáveis de Ambiente Necessárias

**Essenciais para funcionamento:**
```env
# Autenticação
NEXTAUTH_SECRET=doctorquest_super_secret_key_2024_development_only
NEXTAUTH_URL=https://seu-projeto.vercel.app

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://pfetcqlbzjuleqolanbo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Pagamentos
STRIPE_SECRET_KEY=sk_live_seu_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_seu_stripe_publishable_key

# Email
RESEND_API_KEY=re_seu_resend_api_key

# Sentry (Opcional)
SENTRY_DSN=https://seu-sentry-dsn
NEXT_PUBLIC_SENTRY_DSN=https://seu-sentry-dsn
```

### 3. Métodos de Deploy

#### Método 1: Deploy via Vercel CLI (Recomendado)
```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Fazer login na Vercel
vercel login

# Deploy de produção
vercel --prod

# Deploy de preview
vercel
```

#### Método 2: Deploy via Git Push
```bash
# Fazer commit das mudanças
git add .
git commit -m "feat: nova funcionalidade implementada"

# Push para o branch principal
git push origin master

# Deploy automático será executado
```

#### Método 3: Deploy via Dashboard Vercel
```bash
# Acessar: https://vercel.com/dashboard
# Conectar repositório GitHub
# Configurar variáveis de ambiente
# Deploy automático a cada push
```

## 🎯 Processo Passo-a-Passo Detalhado

### Etapa 1: Preparação Local
```bash
cd "D:\CLAUDE\doctorquest-sb-cl"

# Verificar status do Git
git status

# Atualizar dependências
npm install

# Executar build local
npm run build

# Verificar tipos TypeScript
npm run type-check

# Executar linting
npm run lint
```

### Etapa 2: Configuração de Variáveis
```bash
# No dashboard Vercel:
# Project Settings > Environment Variables
# Adicionar todas as variáveis necessárias
# Marcar para: Production, Preview, Development
```

### Etapa 3: Deploy via CLI
```bash
# Fazer login se necessário
vercel login

# Deploy de produção
vercel --prod

# Aguardar conclusão (~2-3 minutos)
# URL será fornecida ao final
```

### Etapa 4: Verificação Pós-Deploy
```bash
# Testar URL fornecida
# Verificar logs no dashboard
# Testar funcionalidades principais:
# - Autenticação
# - Pagamentos Stripe
# - Integração Supabase
```

## 📊 Configurações Otimizadas

### Build Settings
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "nodeVersion": "18.x"
}
```

### Function Configuration
```json
{
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30,
      "memory": 1024
    }
  }
}
```

### Performance Settings
```json
{
  "regions": ["gru1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## 🚨 Troubleshooting Comum

### Build Failures
```bash
# Erro: Module not found
Solution: Verificar imports e dependências

# Erro: TypeScript errors
Solution: Executar npm run type-check localmente

# Erro: Environment variables
Solution: Verificar configuração no dashboard Vercel
```

### Runtime Errors
```bash
# Erro: API routes failing
Solution: Verificar maxDuration nas functions

# Erro: Database connection
Solution: Verificar variáveis Supabase

# Erro: Stripe integration
Solution: Verificar chaves Stripe (live vs test)
```

### Performance Issues
```bash
# Slow loading
Solution: Verificar região (gru1) e otimizar assets

# Function timeouts
Solution: Aumentar maxDuration ou otimizar código

# Memory issues
Solution: Aumentar memory limit nas functions
```

## 🔧 Comandos Úteis

### Vercel CLI Commands
```bash
# Login/logout
vercel login
vercel logout

# Deploy commands
vercel                    # Preview deploy
vercel --prod            # Production deploy
vercel --force           # Force redeploy

# Project management
vercel list              # List projects
vercel ls               # List deployments
vercel logs             # View deployment logs

# Environment variables
vercel env               # Manage environment variables
vercel env add           # Add environment variable
vercel env rm            # Remove environment variable

# Domains
vercel domains           # List domains
vercel domains add       # Add custom domain
```

### Git Workflow
```bash
# Desenvolvimento
git checkout -b feature/nova-funcionalidade
git add .
git commit -m "feat: implementar nova funcionalidade"
git push origin feature/nova-funcionalidade

# Merge para produção
git checkout master
git merge feature/nova-funcionalidade
git push origin master  # Trigger deploy automático
```

## 📈 Métricas de Sucesso

### Deploy Time Esperado
- **Build time**: 2-4 minutos
- **Function deployment**: 30-60 segundos
- **DNS propagation**: 1-2 minutos
- **Total**: 3-7 minutos

### Performance Targets
- **First Contentful Paint**: < 2s
- **Largest Contentful Paint**: < 4s
- **Core Web Vitals**: Todos green
- **Lighthouse Score**: > 90

### Uptime Expectations
- **SLA**: 99.9% uptime
- **Global CDN**: Baixa latência mundial
- **Serverless Functions**: Auto-scaling

## 🔒 Segurança e Melhores Práticas

### Environment Variables
```bash
# Nunca commitar secrets no código
# Usar diferentes keys para preview/production
# Rotacionar chaves regularmente
# Usar valores mais restritivos em produção
```

### Headers de Segurança
```json
{
  "headers": [
    {
      "key": "X-Frame-Options",
      "value": "DENY"
    },
    {
      "key": "X-Content-Type-Options",
      "value": "nosniff"
    },
    {
      "key": "Referrer-Policy",
      "value": "strict-origin-when-cross-origin"
    }
  ]
}
```

### Domain Configuration
```bash
# Configurar domínio customizado
# Implementar SSL automático
# Configurar redirects www/non-www
# Implementar security headers
```

## 📝 Checklist de Deploy

### Pré-Deploy
- [ ] Build local funcionando
- [ ] Testes passando
- [ ] Linting sem erros
- [ ] TypeScript sem erros
- [ ] Variáveis de ambiente configuradas
- [ ] Commits enviados para GitHub

### Durante Deploy
- [ ] Monitorar logs de build
- [ ] Verificar function deployment
- [ ] Confirmar URL de produção
- [ ] Testar funcionalidades críticas

### Pós-Deploy
- [ ] Verificar performance
- [ ] Testar integrações (Stripe, Supabase)
- [ ] Monitorar logs de erro
- [ ] Validar analytics/monitoring
- [ ] Notificar stakeholders

## 🎯 Comandos para Claude

### Deploy automático via CLI:
```
"Execute um deploy no Vercel seguindo o processo documentado em VERCEL_DEPLOY_SUCCESS_GUIDE.md"
```

### Troubleshooting:
```
"Analise problemas de deploy no Vercel seguindo o guia de troubleshooting"
```

### Verificação pós-deploy:
```
"Verifique se o deploy no Vercel foi bem-sucedido testando as funcionalidades principais"
```

---
**Data de criação**: 23/09/2025
**Framework**: Next.js 14.2.32
**Região**: São Paulo (gru1)
**Status**: ✅ Configuração otimizada