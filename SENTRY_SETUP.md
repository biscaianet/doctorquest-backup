# 🛡️ Configuração Sentry - Monitoramento de Erros

## 📋 Passo a Passo Manual

### 1. Criar Conta no Sentry

1. Acesse: https://sentry.io/signup/
2. Crie conta (pode usar GitHub OAuth)
3. Confirme email se necessário

### 2. Criar Organização

1. Nome da organização: `doctorquest`
2. Região: escolha mais próxima (US East recomendado)

### 3. Criar Projeto

1. Plataforma: **Next.js**
2. Nome do projeto: `doctorquest-platform`
3. Copie o **DSN** mostrado

### 4. Configurar Variáveis de Ambiente

Adicione ao `.env.local`:

```env
# Sentry Configuration
NEXT_PUBLIC_SENTRY_DSN=https://...@...ingest.sentry.io/...
SENTRY_AUTH_TOKEN=sntrys_...
SENTRY_ORG=doctorquest
SENTRY_PROJECT=doctorquest-platform
```

### 5. Gerar Auth Token

1. No Sentry, vá para **Settings** → **Auth Tokens**
2. Clique em **Create New Token**
3. Name: `doctorquest-deploy`
4. Scopes necessários:
   - `project:read`
   - `project:releases`
   - `project:write`
   - `org:read`

## 🚀 Configuração Automatizada

Execute o script:

```bash
node scripts/setup-sentry.js
```

## 📊 Configuração no GitHub Secrets

Para CI/CD, adicione nos secrets do GitHub:

```
NEXT_PUBLIC_SENTRY_DSN=https://...
SENTRY_AUTH_TOKEN=sntrys_...
```

## ✅ Verificar Instalação

O Sentry já está integrado no projeto:

- ✅ `@sentry/nextjs` instalado
- ✅ `sentry.client.config.ts` configurado
- ✅ `sentry.server.config.ts` configurado
- ✅ `sentry.edge.config.ts` configurado
- ✅ `next.config.js` com Sentry

### Teste Manual

Adicione um erro de teste em qualquer página:

```javascript
// Em uma página Next.js
export default function TestPage() {
    const triggerError = () => {
        throw new Error('Teste Sentry - DoctorQuest');
    };

    return (
        <button onClick={triggerError}>
            Testar Sentry
        </button>
    );
}
```

## 🔧 Configurações Avançadas

### Performance Monitoring

No `sentry.client.config.ts`:

```javascript
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0, // Performance monitoring
  integrations: [
    new Sentry.BrowserTracing({
      tracingOrigins: ['localhost', 'doctorquest.vercel.app', /^\//],
    }),
  ],
});
```

### Error Filtering

```javascript
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  beforeSend(event) {
    // Filtrar erros específicos
    if (event.exception) {
      const error = event.exception.values[0];
      if (error.value && error.value.includes('Non-Error promise rejection')) {
        return null; // Não enviar este erro
      }
    }
    return event;
  },
});
```

### User Context

```javascript
import * as Sentry from '@sentry/nextjs';

// Definir contexto do usuário
Sentry.setUser({
  id: user.id,
  email: user.email,
});

// Adicionar tags
Sentry.setTag('section', 'dashboard');
Sentry.setTag('plan', 'premium');
```

## 📈 Dashboards e Alertas

### 1. Configurar Alertas

1. No Sentry → **Alerts** → **Create Alert**
2. Configurações recomendadas:
   - Errors: > 10 errors in 1 minute
   - Performance: > 95th percentile response time > 3s
   - Release: New release deployed

### 2. Integração com Slack/Discord

1. **Settings** → **Integrations**
2. Adicione Slack ou Discord
3. Configure notificações por canal

### 3. Release Tracking

O GitHub Actions já está configurado para enviar releases:

```yaml
# No workflow já existente
- name: Notify Sentry of deployment
  run: |
    sentry-cli releases new $VERSION
    sentry-cli releases set-commits --auto $VERSION
    sentry-cli releases finalize $VERSION
    sentry-cli releases deploys $VERSION new -e production
```

## 🐛 Troubleshooting

### Erro: "DSN not found"
- Verifique se `NEXT_PUBLIC_SENTRY_DSN` está no `.env.local`
- DSN deve começar com `https://` e terminar com `/...`

### Erro: "Auth token invalid"
- Gere novo token com scopes corretos
- Verifique se `SENTRY_AUTH_TOKEN` está correto

### Errors não aparecem no Sentry
- Verifique console do browser por erros de configuração
- Teste com erro manual: `throw new Error('test')`
- Confirme se ambiente está em produção

### Performance não funciona
- `tracesSampleRate` deve ser > 0
- Verifique se BrowserTracing está configurado
- Performance só funciona em produção

## 📊 Métricas Importantes

Monitore essas métricas no Sentry:

1. **Error Rate**: < 0.1%
2. **Response Time**: < 2s (95th percentile)
3. **Throughput**: Requests por minuto
4. **User Impact**: Quantos usuários afetados
5. **Release Health**: Success rate das releases

## 🔗 Links Úteis

- Dashboard: https://sentry.io/organizations/doctorquest/
- Documentação: https://docs.sentry.io/platforms/javascript/guides/nextjs/
- API Reference: https://docs.sentry.io/api/
- GitHub Integration: https://docs.sentry.io/product/integrations/source-code-mgmt/github/