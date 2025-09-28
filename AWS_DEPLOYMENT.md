# 🚀 Guia de Deploy DoctorQuest na AWS

## Informações da Conta AWS
- **Account ID**: 506720245216
- **Região Recomendada**: us-east-1 (N. Virginia) ou sa-east-1 (São Paulo)

## Arquitetura de Deploy

### AWS Amplify (Recomendado)
O projeto está configurado para deploy no AWS Amplify, que oferece:
- Deploy automático com CI/CD
- SSL/HTTPS automático
- CDN global (CloudFront)
- Auto-scaling
- Monitoramento integrado

## Passo a Passo do Deploy

### 1. Preparação Local

```bash
# Instalar dependências incluindo Sentry
npm install @sentry/nextjs

# Executar script de preparação
chmod +x scripts/deploy-aws.sh
./scripts/deploy-aws.sh
```

### 2. Configurar AWS Amplify

1. Acesse o [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Clique em "New app" > "Host web app"
3. Conecte seu repositório GitHub
4. Selecione o branch `master`
5. O Amplify detectará automaticamente as configurações do Next.js

### 3. Variáveis de Ambiente no Amplify

No console do Amplify, adicione as seguintes variáveis:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=<sua_url_supabase>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua_chave_anon>
SUPABASE_SERVICE_ROLE_KEY=<sua_chave_service>

# NextAuth
NEXTAUTH_SECRET=<gerar_string_aleatoria_segura>
NEXTAUTH_URL=https://seu-dominio.amplifyapp.com

# Sentry (Monitoramento)
NEXT_PUBLIC_SENTRY_DSN=<seu_dsn_sentry>
SENTRY_ORG=doctorquest
SENTRY_PROJECT=doctorquest-platform
SENTRY_AUTH_TOKEN=<seu_token_sentry>

# Stripe (Pagamentos)
STRIPE_PUBLISHABLE_KEY=<sua_chave_publica_stripe>
STRIPE_SECRET_KEY=<sua_chave_secreta_stripe>

# MercadoPago
MERCADOPAGO_ACCESS_TOKEN=<seu_token_mercadopago>

# Email (Resend)
RESEND_API_KEY=<sua_chave_resend>

# Base URL
NEXT_PUBLIC_BASE_URL=https://seu-dominio.amplifyapp.com

# Ambiente
NODE_ENV=production
```

### 4. Configurar Domínio Personalizado

1. No Amplify Console, vá para "Domain management"
2. Adicione seu domínio (ex: doctorquest.com.br)
3. Configure os registros DNS conforme instruções do Amplify
4. SSL será configurado automaticamente

### 5. Configurar Build Settings

O arquivo `amplify.yml` já está configurado. Verificar no console:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

### 6. Monitoramento com Sentry

1. Crie uma conta no [Sentry](https://sentry.io)
2. Crie um novo projeto Next.js
3. Copie o DSN e configure nas variáveis de ambiente
4. O monitoramento será ativado automaticamente

### 7. Deploy

1. Faça push das alterações para o GitHub
2. O Amplify iniciará o deploy automaticamente
3. Acompanhe o progresso no console
4. Após conclusão, acesse sua aplicação

## Recursos AWS Utilizados

- **AWS Amplify**: Hosting e CI/CD
- **CloudFront**: CDN para distribuição global
- **Route 53**: DNS (se usar domínio personalizado)
- **S3**: Storage para assets estáticos
- **CloudWatch**: Logs e métricas

## Custos Estimados

### Amplify Hosting
- Build: $0.01 por minuto
- Hosting: $0.023 por GB servido
- Storage: $0.023 por GB armazenado

### Estimativa Mensal (aplicação pequena-média)
- ~$5-15 USD/mês para tráfego moderado
- Scaling automático conforme demanda

## Comandos Úteis

### Verificar status do deploy
```bash
aws amplify get-app --app-id <seu-app-id>
```

### Logs do aplicativo
```bash
aws logs tail /aws/amplify/<seu-app-id> --follow
```

### Invalidar cache do CloudFront
```bash
aws cloudfront create-invalidation --distribution-id <dist-id> --paths "/*"
```

## Troubleshooting

### Build falha no Amplify
1. Verificar logs no console
2. Confirmar versão do Node.js (usar 18.x ou superior)
3. Verificar variáveis de ambiente

### Erro 500 após deploy
1. Verificar logs do CloudWatch
2. Confirmar conexão com Supabase
3. Verificar variáveis de ambiente

### Performance lenta
1. Ativar cache do CloudFront
2. Otimizar imagens (usar next/image)
3. Verificar região do deploy

## Segurança

- ✅ HTTPS habilitado automaticamente
- ✅ Variáveis sensíveis protegidas no Amplify
- ✅ Monitoramento de erros com Sentry
- ✅ Headers de segurança configurados no Next.js

## Contato e Suporte

Para problemas com o deploy:
1. Verificar documentação AWS Amplify
2. Consultar logs no CloudWatch
3. Abrir ticket no AWS Support se necessário