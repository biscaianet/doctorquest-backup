# 📋 Configuração AWS Amplify - DoctorQuest

## Conta AWS
- **ID**: 506720245216
- **URL Console**: https://console.aws.amazon.com/

## 🚀 Configuração Passo a Passo

### Passo 1: Acessar AWS Amplify Console

1. Faça login no AWS Console com a conta `506720245216`
2. Navegue para: https://console.aws.amazon.com/amplify/
3. Selecione região: **us-east-1** (N. Virginia) ou **sa-east-1** (São Paulo)

### Passo 2: Criar Nova Aplicação

1. Clique em **"New app"** → **"Host web app"**
2. Selecione **"GitHub"** como fonte
3. Clique em **"Continue"**

### Passo 3: Autorizar GitHub

1. Clique em **"Authorize AWS Amplify"**
2. Selecione o repositório: `doctorquest-sb-cl`
3. Selecione o branch: `master`
4. Clique em **"Next"**

### Passo 4: Configurar Build Settings

O Amplify detectará automaticamente o Next.js. Verifique se o arquivo `amplify.yml` foi detectado:

```yaml
version: 1
backend:
  phases:
    build:
      commands:
        - npm ci --cache .npm --prefer-offline
frontend:
  phases:
    preBuild:
      commands:
        - npm ci --cache .npm --prefer-offline
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - '.next/cache/**/*'
      - '.npm/**/*'
      - 'node_modules/**/*'
```

Clique em **"Next"**

### Passo 5: Adicionar Variáveis de Ambiente

Clique em **"Advanced settings"** e adicione as seguintes variáveis:

```
NEXT_PUBLIC_SUPABASE_URL=<sua_url_supabase>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua_chave_anon>
SUPABASE_SERVICE_ROLE_KEY=<sua_chave_service>
NEXTAUTH_SECRET=<gerar_string_aleatoria_segura>
NEXTAUTH_URL=https://<branch>.<app-id>.amplifyapp.com
NODE_ENV=production
NEXT_PUBLIC_SENTRY_DSN=<seu_dsn_sentry>
STRIPE_PUBLISHABLE_KEY=<sua_chave_publica_stripe>
STRIPE_SECRET_KEY=<sua_chave_secreta_stripe>
MERCADOPAGO_ACCESS_TOKEN=<seu_token_mercadopago>
RESEND_API_KEY=<sua_chave_resend>
NEXT_PUBLIC_BASE_URL=https://<branch>.<app-id>.amplifyapp.com
```

### Passo 6: Configurações Adicionais

Em **"Advanced settings"**, configure:

- **Node.js version**: 18.x
- **Build image**: Amazon Linux:2023
- **Build timeout**: 30 minutes
- **Enable performance mode**: ✅
- **Enable server-side rendering logging**: ✅

### Passo 7: Deploy Inicial

1. Clique em **"Save and deploy"**
2. Aguarde o primeiro build (10-15 minutos)
3. Monitor o progresso no console

### Passo 8: Configurar Domínio Personalizado (Opcional)

1. No menu lateral, clique em **"Domain management"**
2. Clique em **"Add domain"**
3. Insira seu domínio: `doctorquest.com.br`
4. Configure os registros DNS conforme instruído:

   ```
   Tipo: CNAME
   Nome: www
   Valor: <branch>.<app-id>.amplifyapp.com

   Tipo: A
   Nome: @
   Valor: <IP fornecido pelo Amplify>
   ```

5. SSL será configurado automaticamente (pode levar até 48h)

### Passo 9: Configurar Webhooks para CI/CD

1. No menu lateral, clique em **"Build settings"**
2. Vá para aba **"Webhooks"**
3. Crie webhook para branches:
   - Branch: master
   - Events: Push, Pull Request Merged

### Passo 10: Configurar Notificações

1. No menu lateral, clique em **"Notifications"**
2. Adicione e-mail para receber notificações de:
   - Build failures
   - Successful deployments
   - Branch deletions

## 🔍 Monitoramento

### CloudWatch Logs
```bash
# Ver logs da aplicação
aws logs tail /aws/amplify/doctorquest --follow --region us-east-1
```

### Métricas
- Acesse CloudWatch: https://console.aws.amazon.com/cloudwatch/
- Procure por: `AWS/Amplify`

## 📊 Configurar Sentry (Passo Adicional)

1. Acesse: https://sentry.io/signup/
2. Crie organização: `doctorquest`
3. Crie projeto: `doctorquest-platform` (Next.js)
4. Copie o DSN do projeto
5. Adicione nas variáveis do Amplify:
   ```
   NEXT_PUBLIC_SENTRY_DSN=<seu_dsn_aqui>
   SENTRY_AUTH_TOKEN=<seu_token_aqui>
   ```

## ⚡ Performance e Otimizações

### Cache CloudFront
O Amplify configura automaticamente:
- Cache de assets estáticos: 1 ano
- Cache de páginas: 60 segundos
- Revalidação automática

### Compressão
- Gzip/Brotli habilitado automaticamente
- Imagens otimizadas via next/image

## 🛡️ Segurança

### Headers de Segurança
Já configurados no `next.config.js`:
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy

### WAF (Opcional)
Para adicionar AWS WAF:
1. Acesse AWS WAF Console
2. Crie Web ACL
3. Associate com CloudFront do Amplify

## 📈 Custos Estimados

### Amplify Hosting
- Build: $0.01/minuto
- Hosting: $0.023/GB servido
- Storage: $0.023/GB armazenado

### Estimativa Mensal
- Aplicação pequena: ~$5-10 USD
- Aplicação média: ~$15-30 USD
- Aplicação grande: ~$50+ USD

## 🚨 Troubleshooting

### Build Falha
```bash
# Verificar logs detalhados
aws amplify get-job \
  --app-id <app-id> \
  --branch-name master \
  --job-id <job-id>
```

### Variáveis não Funcionam
- Verifique se começam com `NEXT_PUBLIC_` para frontend
- Faça redeploy após adicionar variáveis

### Performance Lenta
- Ative Performance Mode
- Verifique tamanho do bundle
- Use análise do Lighthouse

## 📝 Comandos AWS CLI Úteis

```bash
# Listar apps
aws amplify list-apps

# Ver detalhes do app
aws amplify get-app --app-id <app-id>

# Trigger manual deploy
aws amplify start-job \
  --app-id <app-id> \
  --branch-name master \
  --job-type RELEASE

# Ver status do deploy
aws amplify list-jobs \
  --app-id <app-id> \
  --branch-name master
```

## ✅ Checklist Final

- [ ] Aplicação deployada com sucesso
- [ ] Variáveis de ambiente configuradas
- [ ] SSL funcionando (HTTPS)
- [ ] Domínio personalizado configurado (opcional)
- [ ] Sentry integrado para monitoramento
- [ ] CloudWatch configurado
- [ ] Webhooks para CI/CD automático
- [ ] Notificações configuradas
- [ ] Backup do repositório

## 🎉 Próximos Passos

1. Testar aplicação no URL do Amplify
2. Configurar alertas no CloudWatch
3. Implementar testes E2E
4. Configurar staging environment
5. Implementar blue-green deployments