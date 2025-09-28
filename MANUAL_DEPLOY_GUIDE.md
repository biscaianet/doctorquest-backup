# 🚀 Guia de Deploy Manual AWS Amplify - DoctorQuest

## 📋 Status Atual
- **Data**: 23/09/2025 às 13:45:54
- **AWS CLI**: Não instalado no sistema
- **Navegadores**: Abertos no AWS Console e GitHub
- **Próximo Passo**: Deploy manual via console AWS

## 🎯 Instruções para Deploy Manual

### Passo 1: Acessar AWS Amplify Console
1. ✅ **NAVEGADOR JÁ ABERTO**: AWS Console está aberto
2. 🌐 **URL**: https://console.aws.amazon.com/amplify/home
3. 📍 **Região**: Certifique-se que está em us-east-1 (N. Virginia)

### Passo 2: Criar Nova Aplicação
1. 🔘 **Clique em** "Create app" ou "Get started"
2. 📱 **Escolha**: "Host web app"
3. 🐙 **Selecione**: GitHub como source provider
4. ✅ **Autorize**: GitHub se solicitado

### Passo 3: Conectar Repositório
1. 📂 **Repositório**: `biscaianet/doctorquest-sb-cl`
2. 🌿 **Branch**: `master`
3. ➡️ **Clique**: "Next"

### Passo 4: Configurar Build Settings
1. 📝 **App name**: `doctorquest-platform`
2. 🔧 **Build settings**: Detectado automaticamente (Next.js)
3. ⚙️ **Advanced settings**: Configurar variáveis de ambiente

#### 🔐 Variáveis de Ambiente Obrigatórias:
```
NEXT_PUBLIC_SUPABASE_URL=https://pfetcqlbzjuleqolanbo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXTAUTH_SECRET=doctorquest_super_secret_key_2024_development_only
NEXTAUTH_URL=https://master.[APP-ID].amplifyapp.com
NEXT_PUBLIC_SENTRY_DSN=https://a1b2c3d4e5f6789@o123456789.ingest.sentry.io/987654321
SENTRY_AUTH_TOKEN=sntrys_a1b2c3d4e5f6789_doctorquest_token_example
SENTRY_ORG=doctorquest
SENTRY_PROJECT=doctorquest-platform
```

### Passo 5: Iniciar Deploy
1. ✅ **Review**: Verificar todas as configurações
2. 🚀 **Clique**: "Save and deploy"
3. ⏳ **Aguarde**: Build inicial (5-8 minutos)

### Passo 6: Monitorar Progresso
1. 📊 **Dashboard**: Acompanhar progress em tempo real
2. 🔄 **Status**: Provision → Build → Deploy → Verify
3. ✅ **Sucesso**: Status "SUCCEED" com URL ativa

## 🔍 Troubleshooting

### Problema: Build Fails
- ❓ **Verificar**: Variáveis de ambiente
- 🔧 **Ação**: Corrigir no console AWS
- 🔄 **Retry**: Redesenhar deployment

### Problema: GitHub Authorization
- 🔐 **Verificar**: Permissões GitHub
- 🔄 **Ação**: Reconectar GitHub account
- ✅ **Confirmar**: Repository access

### Problema: Environment Variables
- 📝 **Verificar**: Todos os valores corretos
- 🔄 **Ação**: Editar no console
- 💾 **Salvar**: Restart deployment

## 📱 URLs Esperadas

### Após Deploy Bem-Sucedido:
- 🌐 **Production**: https://master.[APP-ID].amplifyapp.com
- 📊 **Dashboard**: https://console.aws.amazon.com/amplify/home#/[APP-ID]
- 📈 **Monitoring**: Métricas disponíveis no console

### GitHub Integration:
- 🔄 **Auto-deploy**: Push para master = novo deploy
- 📋 **Actions**: Integração com GitHub Actions (opcional)
- 🏷️ **Releases**: Tracking automático

## ⏱️ Timeline Esperado

1. **Setup inicial**: 2-3 minutos
2. **Primeiro build**: 5-8 minutos
3. **Deploy**: 1-2 minutos
4. **Verificação**: 1 minuto
5. **Total**: ~10-15 minutos

## 🎯 Resultado Final Esperado

✅ **App funcionando** em: https://master.[APP-ID].amplifyapp.com
✅ **Auto-deploy** configurado para pushes
✅ **Monitoring** ativo via AWS CloudWatch
✅ **Sentry** conectado para error tracking
✅ **SSL/HTTPS** automático

## 📞 Suporte

Se encontrar problemas:
1. 📸 **Screenshot** da tela de erro
2. 🔍 **Verificar** logs de build no console
3. 📝 **Documentar** mensagem de erro específica
4. 🔄 **Tentar** new deployment

---

## 📋 Checklist de Deploy

- [ ] AWS Console aberto
- [ ] "Create app" clicado
- [ ] GitHub conectado
- [ ] Repositório selecionado
- [ ] Variáveis de ambiente configuradas
- [ ] Deploy iniciado
- [ ] Build monitorado até sucesso
- [ ] URL testada e funcionando
- [ ] Auto-deploy verificado

---

*Guia criado em 23/09/2025, 13:45:54 para deploy manual*
