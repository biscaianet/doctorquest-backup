# 🤖 Instruções para Claude - Deploy Vercel

## 📋 Comando de Ativação
Quando o usuário solicitar um deploy no Vercel, execute EXATAMENTE este processo:

```
"Execute um deploy no Vercel seguindo o processo documentado em VERCEL_DEPLOY_SUCCESS_GUIDE.md"
```

## 🎯 Processo Obrigatório - Passo a Passo

### 1. Verificação Inicial do Projeto
```bash
# Navegar para o diretório do projeto
Bash: cd "D:\CLAUDE\doctorquest-sb-cl"

# Verificar status do Git
Bash: git status

# Verificar se há mudanças não commitadas
Bash: git diff-index --quiet HEAD --
```

### 2. Validações Pré-Deploy
```bash
# Verificar se Node.js está disponível
Bash: node --version

# Instalar/atualizar dependências
Bash: npm install

# Executar verificação de tipos TypeScript
Bash: npm run type-check

# Executar linting
Bash: npm run lint

# Fazer build local para validação
Bash: npm run build
```

### 3. Verificação de Vercel CLI
```bash
# Verificar se Vercel CLI está instalado
Bash: vercel --version

# Se não estiver instalado, instalar globalmente
Bash: npm install -g vercel

# Verificar autenticação
Bash: vercel whoami
```

### 4. Preparação do Deploy
```bash
# Se há mudanças não commitadas, perguntar ao usuário
# Se autorizado, fazer commit automático
Bash: git add .
Bash: git commit -m "feat: deploy automation - $(date)"

# Push para GitHub (se necessário)
Bash: git push origin master
```

### 5. Execução do Deploy

#### Deploy de Produção (Padrão):
```bash
# Deploy para produção
Bash: vercel --prod

# Aguardar conclusão (2-4 minutos)
# Capturar URL retornada
```

#### Deploy de Preview (Se solicitado):
```bash
# Deploy para preview
Bash: vercel

# Aguardar conclusão
# Capturar URL retornada
```

### 6. Verificação Pós-Deploy
```bash
# Listar deployments recentes
Bash: vercel ls

# Verificar logs se necessário
Bash: vercel logs

# Obter detalhes do projeto
Bash: vercel inspect
```

### 7. Testes de Validação (Opcional)
```bash
# Testar se a URL está respondendo
# Verificar funcionalidades críticas
# Monitorar por alguns minutos
```

## 🚨 Situações de Erro e Soluções

### Build Failures:
```bash
# Se npm run build falhar localmente:
1. Verificar erros de TypeScript: npm run type-check
2. Verificar erros de sintaxe: npm run lint
3. Verificar dependências: npm install
4. Verificar variáveis de ambiente

# Se vercel deploy falhar:
1. Verificar logs: vercel logs
2. Verificar configuração: vercel.json
3. Verificar variáveis no dashboard Vercel
4. Tentar redeploy: vercel --force
```

### Authentication Issues:
```bash
# Se vercel whoami falhar:
Bash: vercel logout
Bash: vercel login

# Seguir instruções de autenticação
```

### Network/Timeout Issues:
```bash
# Se deploy demorar muito:
1. Verificar conexão com internet
2. Tentar novamente: vercel --force
3. Verificar status do Vercel: https://vercel-status.com
```

### Environment Variables:
```bash
# Se erro relacionado a env vars:
1. Acessar dashboard Vercel
2. Project Settings > Environment Variables
3. Verificar se todas estão configuradas:
   - NEXTAUTH_SECRET
   - NEXTAUTH_URL
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - STRIPE_SECRET_KEY
   - STRIPE_PUBLISHABLE_KEY
   - RESEND_API_KEY
```

## 📊 Métricas de Sucesso Esperadas

### Deploy Time:
- **Build**: 2-4 minutos
- **Function deployment**: 30-60 segundos
- **Total**: 3-5 minutos

### Sinais de Sucesso:
- ✅ Build completed successfully
- ✅ Deployment ready
- ✅ URL disponível e acessível
- ✅ Funções API respondendo
- ✅ Integração com Supabase funcionando

### URLs Importantes:
- **Dashboard**: https://vercel.com/dashboard
- **Projeto**: URL será fornecida após deploy
- **Logs**: Acessível via dashboard ou CLI

## 🎭 Comportamento do Claude

### ✅ FAZER:
- Seguir todas as etapas de validação
- Aguardar conclusão completa do deploy
- Capturar e reportar URLs de deploy
- Monitorar logs em caso de erro
- Fornecer relatório detalhado ao usuário

### ❌ NÃO FAZER:
- Pular validações pré-deploy
- Cancelar deploy antes da conclusão
- Modificar arquivos de configuração sem permissão
- Assumir que variáveis estão configuradas
- Ignorar erros de build

## 🔧 Comandos de Emergência

### Rollback (se necessário):
```bash
# Listar deployments
Bash: vercel ls

# Promover deployment anterior
Bash: vercel promote [deployment-url]
```

### Force Redeploy:
```bash
# Forçar novo deploy
Bash: vercel --force --prod
```

### Debug Logs:
```bash
# Ver logs detalhados
Bash: vercel logs --follow

# Ver logs de build específico
Bash: vercel logs [deployment-url]
```

## 📝 Relatório Final Obrigatório

### Template de resposta ao usuário:
```markdown
## 🎯 Resultado do Deploy Vercel

**Status**: [✅ Sucesso / ❌ Falha]
**Tipo**: [Produção / Preview]
**Duração**: [tempo total]
**URL**: [URL do deployment]

### Validações Executadas:
- [✅/❌] Build local aprovado
- [✅/❌] TypeScript sem erros
- [✅/❌] Linting aprovado
- [✅/❌] Deploy Vercel concluído

### Detalhes:
- [Resumo das ações executadas]
- [Problemas encontrados e soluções]
- [URLs importantes]

### Próximos Passos:
- [Se sucesso: site está online e funcionando]
- [Se falha: análise detalhada e recomendações]
- [Links para monitoramento]
```

## 🔄 Workflow Completo

### 1. Preparação (2-3 minutos):
- Verificações de ambiente
- Validações de código
- Build local

### 2. Deploy (3-5 minutos):
- Autenticação Vercel
- Upload e build
- Deployment de functions

### 3. Validação (1-2 minutos):
- Teste de URLs
- Verificação de funcionalidades
- Monitoramento inicial

### 4. Relatório (1 minuto):
- Compilação de resultados
- Geração de relatório
- Recomendações

**Tempo total esperado**: 7-11 minutos

## 🚀 Comandos Rápidos para Situações Comuns

### Deploy Normal:
```bash
cd "D:\CLAUDE\doctorquest-sb-cl" && npm run build && vercel --prod
```

### Deploy com Validação Completa:
```bash
cd "D:\CLAUDE\doctorquest-sb-cl" && npm install && npm run type-check && npm run lint && npm run build && vercel --prod
```

### Deploy de Emergência:
```bash
cd "D:\CLAUDE\doctorquest-sb-cl" && vercel --force --prod
```

---
**Data de criação**: 23/09/2025
**Framework**: Next.js 14.2.32
**Vercel CLI**: Latest
**Região preferida**: gru1 (São Paulo)