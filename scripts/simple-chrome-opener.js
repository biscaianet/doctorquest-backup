const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

async function openChromeForServices() {
    console.log('🌐 Abrindo Google Chrome para AWS e GitHub...');

    try {
        // Abrir Google Chrome
        const browser = await chromium.launch({
            headless: false,
            channel: 'chrome',
            args: [
                '--start-maximized',
                '--disable-blink-features=AutomationControlled'
            ]
        });

        console.log('✅ Google Chrome iniciado');

        // Abrir AWS Console
        const awsContext = await browser.newContext();
        const awsPage = await awsContext.newPage();

        console.log('🔧 Abrindo AWS Console...');
        await awsPage.goto('https://console.aws.amazon.com/amplify/');
        console.log('✅ AWS Console aberto');

        // Abrir GitHub em nova aba
        const githubContext = await browser.newContext();
        const githubPage = await githubContext.newPage();

        console.log('🐙 Abrindo GitHub...');
        await githubPage.goto('https://github.com/biscaianet/doctorquest-sb-cl');
        console.log('✅ GitHub aberto');

        // Abrir AWS IAM para verificar usuários
        const iamContext = await browser.newContext();
        const iamPage = await iamContext.newPage();

        console.log('👤 Abrindo AWS IAM...');
        await iamPage.goto('https://console.aws.amazon.com/iam/home');
        console.log('✅ AWS IAM aberto');

        // Atualizar summary
        await updateSummary();

        console.log('\n🎯 Setup concluído!');
        console.log('📊 3 abas abertas no Google Chrome:');
        console.log('   1. AWS Amplify Console');
        console.log('   2. GitHub Repository');
        console.log('   3. AWS IAM Console');
        console.log('\n💡 Configure manualmente os serviços nas abas abertas');

        // Manter aberto
        console.log('\n⏳ Navegadores mantidos abertos para configuração manual...');

        return { browser, awsPage, githubPage, iamPage };

    } catch (error) {
        console.error('❌ Erro:', error.message);
        throw error;
    }
}

async function updateSummary() {
    try {
        const summaryPath = path.join(__dirname, '..', 'summary.md');
        let summaryContent = await fs.readFile(summaryPath, 'utf8');

        const newProgress = `## 🚀 Status Atual

### 🌐 Google Chrome Setup - Executado
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Browser**: Google Chrome via Playwright
- **Status**: ✅ 3 abas abertas para configuração manual
- **Serviços**: AWS Amplify, GitHub, AWS IAM

### 📊 Próximos Passos:
1. ✅ AWS Console aberto
2. ✅ GitHub repositório aberto
3. ✅ AWS IAM aberto para verificar usuários
4. 🔄 Configuração manual dos serviços
5. 🔄 Verificação de integrações

`;

        const progressRegex = /## 🚀 Status Atual[^#]*/;
        summaryContent = summaryContent.replace(progressRegex, newProgress);

        await fs.writeFile(summaryPath, summaryContent, 'utf8');
        console.log('📝 Summary.md atualizado');
    } catch (error) {
        console.error('❌ Erro ao atualizar summary:', error.message);
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    openChromeForServices()
        .then(() => {
            console.log('\n🎉 Sucesso! Google Chrome configurado com AWS e GitHub');
        })
        .catch(error => {
            console.error('\n💥 Falha no setup:', error.message);
            process.exit(1);
        });
}

module.exports = { openChromeForServices };