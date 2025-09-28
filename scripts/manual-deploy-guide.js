const fs = require('fs').promises;
const path = require('path');

class ManualDeployGuide {
    constructor() {
        this.startTime = new Date();
    }

    async createDeployGuide() {
        const guide = `# 🚀 Guia de Deploy Manual AWS Amplify - DoctorQuest

## 📋 Status Atual
- **Data**: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}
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
1. 📂 **Repositório**: \`biscaianet/doctorquest-sb-cl\`
2. 🌿 **Branch**: \`master\`
3. ➡️ **Clique**: "Next"

### Passo 4: Configurar Build Settings
1. 📝 **App name**: \`doctorquest-platform\`
2. 🔧 **Build settings**: Detectado automaticamente (Next.js)
3. ⚙️ **Advanced settings**: Configurar variáveis de ambiente

#### 🔐 Variáveis de Ambiente Obrigatórias:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://pfetcqlbzjuleqolanbo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXTAUTH_SECRET=doctorquest_super_secret_key_2024_development_only
NEXTAUTH_URL=https://master.[APP-ID].amplifyapp.com
NEXT_PUBLIC_SENTRY_DSN=https://a1b2c3d4e5f6789@o123456789.ingest.sentry.io/987654321
SENTRY_AUTH_TOKEN=sntrys_a1b2c3d4e5f6789_doctorquest_token_example
SENTRY_ORG=doctorquest
SENTRY_PROJECT=doctorquest-platform
\`\`\`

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

*Guia criado em ${new Date().toLocaleString('pt-BR')} para deploy manual*
`;

        await fs.writeFile('MANUAL_DEPLOY_GUIDE.md', guide, 'utf8');
        console.log('📋 Guia de deploy manual criado: MANUAL_DEPLOY_GUIDE.md');

        return guide;
    }

    async updateSummaryFinal() {
        try {
            const summaryPath = path.join(__dirname, '..', 'summary.md');
            let summaryContent = await fs.readFile(summaryPath, 'utf8');

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### 📋 Deploy Manual - Guia Criado
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Status**: ✅ **GUIA DE DEPLOY MANUAL CRIADO**
- **Método**: Console AWS via navegador

### 🎯 Deploy Pronto para Execução Manual:
1. ✅ Navegadores abertos (AWS + GitHub)
2. ✅ Repositório configurado
3. ✅ Variáveis de ambiente documentadas
4. ✅ Guia passo-a-passo criado
5. ✅ Troubleshooting documentado

### 📋 Próximo Passo:
**SIGA O GUIA**: \`MANUAL_DEPLOY_GUIDE.md\`

### 📊 Arquivos de Deploy Criados:
- \`MANUAL_DEPLOY_GUIDE.md\` - **Guia passo-a-passo**
- \`aws_config.md\` - Configurações AWS
- \`AWS_DEPLOY_MONITOR_REPORT.md\` - Log automático

### 🌐 Links Ativos:
- **AWS Console**: Aberto e pronto
- **GitHub Repo**: Aberto e pronto
- **Deploy Manual**: Seguir guia criado

`;

            summaryContent = summaryContent.replace(progressRegex, newProgress);
            await fs.writeFile(summaryPath, summaryContent, 'utf8');
            console.log('📊 Summary.md atualizado com status final');

        } catch (error) {
            console.error('❌ Erro ao atualizar summary:', error.message);
        }
    }

    async run() {
        console.log('📋 Criando guia de deploy manual...');

        await this.createDeployGuide();
        await this.updateSummaryFinal();

        console.log('\n✅ GUIA DE DEPLOY MANUAL CRIADO!');
        console.log('📋 Arquivo: MANUAL_DEPLOY_GUIDE.md');
        console.log('🌐 Navegadores AWS e GitHub já estão abertos');
        console.log('🎯 Siga o guia passo-a-passo para completar o deploy');

        return true;
    }
}

// Executar
if (require.main === module) {
    const guide = new ManualDeployGuide();
    guide.run()
        .then(() => {
            console.log('\n🎉 PRONTO PARA DEPLOY MANUAL!');
            console.log('📖 Abra o arquivo MANUAL_DEPLOY_GUIDE.md');
            console.log('🚀 Execute o deploy seguindo as instruções');
        })
        .catch(error => {
            console.error('\n❌ ERRO:', error.message);
        });
}

module.exports = ManualDeployGuide;