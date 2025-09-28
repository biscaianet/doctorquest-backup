# 🤖 Instruções para Claude - Deploy AWS Amplify

## 📋 Comando de Ativação
Quando o usuário solicitar um deploy no AWS, execute EXATAMENTE este processo:

```
"Execute um deploy no AWS Amplify seguindo o processo de sucesso documentado"
```

## 🎯 Processo Obrigatório - Passo a Passo

### 1. Verificação Inicial
```bash
# Ler o guia de processo de sucesso
Read: D:\CLAUDE\doctorquest-sb-cl\AWS_DEPLOY_SUCCESS_GUIDE.md

# Verificar status atual do projeto
Bash: cd "D:\CLAUDE\doctorquest-sb-cl" && git status
```

### 2. Acesso ao AWS Console
```javascript
// Usar Playwright MCP para acessar o console
mcp__playwright__browser_navigate: https://sa-east-1.console.aws.amazon.com/amplify/apps/dop9c1coq042n

// Aguardar carregamento completo
mcp__playwright__browser_wait_for: time=10

// Tirar snapshot para verificar estado
mcp__playwright__browser_snapshot
```

### 3. Navegação para Deploys
```javascript
// Ir para visão geral se não estiver lá
mcp__playwright__browser_click: "Visão geral"

// Clicar no branch master
mcp__playwright__browser_click: "master branch card"

// Aguardar página de deploys carregar
mcp__playwright__browser_wait_for: time=5
```

### 4. Verificação de Variáveis de Ambiente (SE NECESSÁRIO)
```javascript
// APENAS se houver indicação de problemas, verificar:
mcp__playwright__browser_click: "Variáveis de ambiente"

// Confirmar presença de:
// - STRIPE_SECRET_KEY
// - STRIPE_PUBLISHABLE_KEY
// - NEXTAUTH_SECRET
// - SUPABASE_* (todas)
// - RESEND_API_KEY
```

### 5. Execução do Deploy
```javascript
// Voltar para página de deploys
mcp__playwright__browser_click: "Implantações"

// Encontrar o último deploy bem-sucedido (geralmente #6)
// Clicar em "Reimplantar esta versão"
mcp__playwright__browser_click: "Reimplantar esta versão"

// Aguardar início do deploy
mcp__playwright__browser_wait_for: time=10
```

### 6. Monitoramento do Deploy
```javascript
// Aguardar progresso (3-4 minutos total)
mcp__playwright__browser_wait_for: time=60

// Verificar status periodicamente
mcp__playwright__browser_snapshot

// Continuar aguardando até status "Implantado" ou "Com falha"
// Aguardar até ver "SUCCEED" status
```

### 7. Validação Final
```javascript
// Confirmar deploy bem-sucedido
// Status deve mostrar: "Implantado" com ícone verde
// Duração esperada: ~2-3 minutos

// Opcional: Testar o site
mcp__playwright__browser_navigate: https://master.dop9c1coq042n.amplifyapp.com
```

## 🚨 Situações de Erro

### Se Deploy Falhar:
1. **Tirar snapshot da página de erro**
2. **Clicar na aba "Compilação" para ver logs**
3. **Identificar erro específico**
4. **Verificar variáveis de ambiente se erro relacionado a APIs**
5. **Seguir troubleshooting do AWS_DEPLOY_SUCCESS_GUIDE.md**

### Erros Comuns e Soluções:
- **Stripe API Error**: Verificar STRIPE_SECRET_KEY e STRIPE_PUBLISHABLE_KEY
- **Supabase Error**: Verificar SUPABASE_* variáveis
- **Build Timeout**: Aguardar mais tempo ou verificar código
- **Git Error**: Verificar conectividade com GitHub

## 📊 Métricas de Sucesso
- **Duração esperada**: 2-4 minutos
- **Status final**: "Implantado" com ícone verde
- **Deploy ID**: Sequencial (último foi #6)
- **URL funcional**: https://master.dop9c1coq042n.amplifyapp.com

## 🎭 Comportamento do Claude

### ✅ FAZER:
- Seguir EXATAMENTE este processo
- Aguardar carregamentos completos
- Monitorar até conclusão
- Documentar qualquer erro encontrado
- Usar MCP tools conforme especificado

### ❌ NÃO FAZER:
- Pular etapas do processo
- Assumir que variáveis estão configuradas
- Cancelar antes da conclusão
- Modificar configurações sem necessidade
- Usar ferramentas diferentes das especificadas

## 🗂️ Arquivos de Referência

### Obrigatório ler antes de iniciar:
- `AWS_DEPLOY_SUCCESS_GUIDE.md` - Processo detalhado
- `CLAUDE_DEPLOY_INSTRUCTIONS.md` - Este arquivo

### Para troubleshooting:
- Logs do AWS Console (aba Compilação)
- Status da página de implantações
- Configurações de variáveis de ambiente

## 📝 Relatório Final

### Sempre fornecer ao usuário:
```markdown
## 🎯 Resultado do Deploy

**Status**: [✅ Sucesso / ❌ Falha]
**Deploy ID**: #[número]
**Duração**: [tempo]
**URL**: https://master.dop9c1coq042n.amplifyapp.com

### Detalhes:
- [Resumo do que foi feito]
- [Problemas encontrados e resolvidos]
- [Status final verificado]

### Próximos passos:
- [Se sucesso: site está online e funcionando]
- [Se falha: análise do erro e recomendações]
```

---
**Data de criação**: 23/09/2025
**Baseado no deploy bem-sucedido**: #6
**Última validação**: 23/09/2025 18:48