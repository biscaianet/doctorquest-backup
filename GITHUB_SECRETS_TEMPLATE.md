# 🔐 GitHub Secrets para Deploy AWS

Configure estes secrets no seu repositório GitHub para habilitar CI/CD automático.

## Como Adicionar Secrets

1. Acesse seu repositório no GitHub
2. Vá para **Settings** → **Secrets and variables** → **Actions**
3. Clique em **New repository secret**
4. Adicione cada secret listado abaixo

## Secrets Obrigatórios

### AWS Credentials
```
AWS_ACCESS_KEY_ID=<seu_access_key_id>
AWS_SECRET_ACCESS_KEY=<seu_secret_access_key>
```

**Como obter:**
1. Acesse IAM no AWS Console
2. Crie um novo usuário ou use existente
3. Adicione política: `AdministratorAccess-Amplify`
4. Gere Access Keys

### Supabase
```
NEXT_PUBLIC_SUPABASE_URL=<sua_url_projeto>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua_chave_anon>
SUPABASE_SERVICE_ROLE_KEY=<sua_chave_service>
```

**Como obter:**
1. Acesse dashboard.supabase.com
2. Selecione seu projeto
3. Settings → API

### NextAuth
```
NEXTAUTH_SECRET=<string_aleatoria_segura>
```

**Como gerar:**
```bash
openssl rand -base64 32
```

### Sentry (Opcional)
```
SENTRY_AUTH_TOKEN=<seu_token_auth>
NEXT_PUBLIC_SENTRY_DSN=<seu_dsn_projeto>
```

**Como obter:**
1. Acesse sentry.io
2. Settings → Auth Tokens
3. Create New Token com escopos: project:releases

### Stripe (Opcional)
```
STRIPE_PUBLISHABLE_KEY=<pk_live_...>
STRIPE_SECRET_KEY=<sk_live_...>
STRIPE_WEBHOOK_SECRET=<whsec_...>
```

### MercadoPago (Opcional)
```
MERCADOPAGO_ACCESS_TOKEN=<seu_access_token>
```

### Resend (Email - Opcional)
```
RESEND_API_KEY=<re_...>
```

## Verificar Secrets

Use este comando para listar os secrets configurados (não mostra valores):

```bash
gh secret list
```

## Template de Configuração

Crie um arquivo `.env.production` local (NÃO commitar):

```env
# AWS
AWS_REGION=us-east-1
AWS_ACCOUNT_ID=506720245216

# Amplify App (após criar no console)
AMPLIFY_APP_ID=<seu_app_id>
AMPLIFY_APP_NAME=doctorquest-platform

# URLs de Produção
PRODUCTION_URL=https://master.<app-id>.amplifyapp.com
NEXT_PUBLIC_BASE_URL=https://master.<app-id>.amplifyapp.com

# Ambiente
NODE_ENV=production
```

## Segurança

⚠️ **IMPORTANTE:**
- Nunca commite secrets no repositório
- Use secrets diferentes para dev/staging/prod
- Rotacione secrets regularmente
- Limite permissões IAM ao mínimo necessário

## Permissões IAM Mínimas

Crie uma política customizada com apenas as permissões necessárias:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "amplify:GetApp",
        "amplify:GetJob",
        "amplify:ListApps",
        "amplify:ListJobs",
        "amplify:StartJob",
        "amplify:UpdateApp"
      ],
      "Resource": [
        "arn:aws:amplify:us-east-1:506720245216:apps/*/branches/*",
        "arn:aws:amplify:us-east-1:506720245216:apps/*"
      ]
    }
  ]
}
```

## Verificação Final

Após configurar todos os secrets:

1. Faça um push para o branch master
2. Verifique a aba **Actions** no GitHub
3. O workflow deve executar automaticamente
4. Confirme deploy bem-sucedido no Amplify Console