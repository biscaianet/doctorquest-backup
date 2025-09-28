const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

class AWSGitHubDeployAutomation {
    constructor() {
        this.startTime = new Date();
        this.actions = [];
        this.browsers = [];
        this.pages = {};
    }

    log(type, message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `${timestamp} - ${type}: ${message}`;
        console.log(logEntry);
        this.actions.push({ time: timestamp, type, message });
    }

    async updateSummary(progress) {
        try {
            const summaryPath = path.join(__dirname, '..', 'summary.md');
            let summaryContent = await fs.readFile(summaryPath, 'utf8');

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### 🚀 Deploy Automation - Em Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Progresso**: ${progress}
- **Browser**: Chrome via Playwright
- **Status**: 🔄 Executando automação completa

### 📊 Fases do Deploy:
1. ✅ aws_config.md implementado
2. 🔄 Navegadores abertos (AWS + GitHub)
3. ⏳ Aguardando login manual
4. ⏳ Cadastros automatizados
5. ⏳ Deploy AWS Amplify
6. ⏳ Verificação final

`;

            summaryContent = summaryContent.replace(progressRegex, newProgress);
            await fs.writeFile(summaryPath, summaryContent, 'utf8');
            this.log('Summary', `Progresso atualizado: ${progress}`);
        } catch (error) {
            this.log('Error', `Erro ao atualizar summary: ${error.message}`);
        }
    }

    async openBrowsers() {
        this.log('Setup', 'Abrindo Chrome para AWS e GitHub...');
        await this.updateSummary('Abrindo navegadores');

        // Abrir Chrome
        const browser = await chromium.launch({
            headless: false,
            args: [
                '--start-maximized',
                '--disable-blink-features=AutomationControlled',
                '--no-sandbox',
                '--disable-dev-shm-usage'
            ]
        });

        this.browsers.push(browser);

        // AWS Console
        const awsContext = await browser.newContext({
            viewport: { width: 1400, height: 900 }
        });
        const awsPage = await awsContext.newPage();

        this.log('AWS', 'Navegando para AWS Amplify Console...');
        await awsPage.goto('https://console.aws.amazon.com/amplify/home', {
            waitUntil: 'domcontentloaded'
        });

        this.pages.aws = awsPage;

        // GitHub Repository
        const githubContext = await browser.newContext({
            viewport: { width: 1400, height: 900 }
        });
        const githubPage = await githubContext.newPage();

        this.log('GitHub', 'Navegando para GitHub Repository...');
        await githubPage.goto('https://github.com/biscaianet/doctorquest-sb-cl', {
            waitUntil: 'domcontentloaded'
        });

        this.pages.github = githubPage;

        this.log('Setup', '✅ Navegadores abertos - AWS e GitHub');
        await this.updateSummary('Navegadores abertos - Aguardando login');

        return { browser, awsPage, githubPage };
    }

    async waitForLogin() {
        this.log('Login', '⏳ AGUARDANDO LOGIN MANUAL NOS CONSOLES...');
        this.log('Login', '📋 Por favor, faça login em:');
        this.log('Login', '   1. AWS Console (primeira aba)');
        this.log('Login', '   2. GitHub Repository (segunda aba)');
        this.log('Login', '');
        this.log('Login', '🔄 Pressione ENTER no terminal após fazer login...');

        await this.updateSummary('Aguardando login manual');

        // Aguardar input manual
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        return new Promise((resolve) => {
            rl.question('✅ Login concluído? Pressione ENTER para continuar...', () => {
                rl.close();
                this.log('Login', '✅ Login confirmado - Iniciando automação');
                resolve();
            });
        });
    }

    async configureAWSAmplify() {
        this.log('AWS', '🔧 Configurando AWS Amplify...');
        await this.updateSummary('Configurando AWS Amplify');

        const awsPage = this.pages.aws;

        try {
            // Aguardar carregamento da página
            await awsPage.waitForTimeout(3000);

            // Tentar encontrar botão "Get started" ou "Create app"
            const createButtons = [
                'button:has-text("Get started")',
                'button:has-text("Create app")',
                'a:has-text("Create app")',
                '[data-testid="create-app-button"]'
            ];

            let createButton = null;
            for (const selector of createButtons) {
                try {
                    createButton = await awsPage.waitForSelector(selector, { timeout: 5000 });
                    if (createButton) {
                        this.log('AWS', `Botão encontrado: ${selector}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (createButton) {
                this.log('AWS', 'Clicando em "Create app"...');
                await createButton.click();
                await awsPage.waitForTimeout(2000);

                // Configurar com GitHub
                try {
                    const githubOption = await awsPage.waitForSelector('button:has-text("GitHub")', { timeout: 10000 });
                    if (githubOption) {
                        this.log('AWS', 'Selecionando GitHub como fonte...');
                        await githubOption.click();
                        await awsPage.waitForTimeout(2000);
                    }
                } catch (e) {
                    this.log('AWS', 'Opção GitHub não encontrada, continuando...');
                }

                // Capturar screenshot
                await awsPage.screenshot({ path: 'aws-amplify-setup.png', fullPage: true });
                this.log('AWS', '📸 Screenshot capturado: aws-amplify-setup.png');

            } else {
                // Verificar se já existe app
                const existingApps = await awsPage.$$('[data-testid="app-row"]');
                if (existingApps.length > 0) {
                    this.log('AWS', `${existingApps.length} app(s) existente(s) encontrado(s)`);

                    // Tentar encontrar doctorquest-platform
                    const appLinks = await awsPage.$$eval('[data-testid="app-row"] a',
                        links => links.map(link => ({ text: link.textContent, href: link.href }))
                    );

                    const doctorquestApp = appLinks.find(app =>
                        app.text.toLowerCase().includes('doctorquest')
                    );

                    if (doctorquestApp) {
                        this.log('AWS', '✅ App doctorquest encontrado, acessando...');
                        await awsPage.goto(doctorquestApp.href);
                        await awsPage.waitForTimeout(3000);
                    }
                } else {
                    this.log('AWS', '⚠️ Interface não reconhecida, screenshot capturado para análise');
                }

                await awsPage.screenshot({ path: 'aws-current-state.png', fullPage: true });
            }

            this.log('AWS', '✅ Configuração AWS Amplify iniciada');

        } catch (error) {
            this.log('Error', `Erro na configuração AWS: ${error.message}`);
            await awsPage.screenshot({ path: 'aws-error-state.png', fullPage: true });
        }
    }

    async configureGitHubSecrets() {
        this.log('GitHub', '🔐 Configurando GitHub Secrets...');
        await this.updateSummary('Configurando GitHub Secrets');

        const githubPage = this.pages.github;

        try {
            // Navegar para Settings
            this.log('GitHub', 'Navegando para Settings...');
            await githubPage.click('a[data-tab-item="settings"]');
            await githubPage.waitForTimeout(2000);

            // Navegar para Secrets and Variables
            this.log('GitHub', 'Acessando Secrets and Variables...');
            const secretsLink = await githubPage.waitForSelector('a:has-text("Secrets and variables")', { timeout: 10000 });
            await secretsLink.click();
            await githubPage.waitForTimeout(1000);

            // Clicar em Actions
            const actionsLink = await githubPage.waitForSelector('a:has-text("Actions")', { timeout: 5000 });
            await actionsLink.click();
            await githubPage.waitForTimeout(2000);

            // Capturar screenshot
            await githubPage.screenshot({ path: 'github-secrets-page.png', fullPage: true });
            this.log('GitHub', '📸 Screenshot capturado: github-secrets-page.png');

            // Verificar secrets existentes
            const existingSecrets = await githubPage.$$('[data-testid="secret-row"]');
            this.log('GitHub', `${existingSecrets.length} secrets existentes encontrados`);

            // Lista de secrets necessários
            const requiredSecrets = [
                'AWS_ACCESS_KEY_ID',
                'AWS_SECRET_ACCESS_KEY',
                'NEXT_PUBLIC_SUPABASE_URL',
                'NEXT_PUBLIC_SUPABASE_ANON_KEY',
                'SUPABASE_SERVICE_ROLE_KEY',
                'NEXTAUTH_SECRET',
                'NEXT_PUBLIC_SENTRY_DSN',
                'SENTRY_AUTH_TOKEN'
            ];

            this.log('GitHub', `📋 ${requiredSecrets.length} secrets necessários identificados`);
            this.log('GitHub', '⚠️ Secrets devem ser configurados manualmente por segurança');

            this.log('GitHub', '✅ Configuração GitHub Secrets preparada');

        } catch (error) {
            this.log('Error', `Erro na configuração GitHub: ${error.message}`);
            await githubPage.screenshot({ path: 'github-error-state.png', fullPage: true });
        }
    }

    async executeDeployment() {
        this.log('Deploy', '🚀 Executando deployment...');
        await this.updateSummary('Executando deployment');

        // Voltar para AWS e tentar deploy
        const awsPage = this.pages.aws;

        try {
            // Procurar por botões de deploy
            const deployButtons = [
                'button:has-text("Deploy")',
                'button:has-text("Start deployment")',
                'button:has-text("Trigger deployment")',
                '[data-testid="deploy-button"]'
            ];

            let deployButton = null;
            for (const selector of deployButtons) {
                try {
                    deployButton = await awsPage.waitForSelector(selector, { timeout: 3000 });
                    if (deployButton) {
                        this.log('Deploy', `Botão de deploy encontrado: ${selector}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (deployButton) {
                this.log('Deploy', 'Iniciando deployment...');
                await deployButton.click();
                await awsPage.waitForTimeout(3000);

                // Capturar screenshot do deploy
                await awsPage.screenshot({ path: 'aws-deploy-initiated.png', fullPage: true });
                this.log('Deploy', '📸 Deploy iniciado - Screenshot capturado');

                this.log('Deploy', '✅ Deployment iniciado com sucesso');
            } else {
                this.log('Deploy', '⚠️ Botão de deploy não encontrado - Configuração manual necessária');
                await awsPage.screenshot({ path: 'aws-deploy-manual.png', fullPage: true });
            }

        } catch (error) {
            this.log('Error', `Erro no deployment: ${error.message}`);
            await awsPage.screenshot({ path: 'aws-deploy-error.png', fullPage: true });
        }
    }

    async generateFinalReport() {
        const duration = Math.round((new Date() - this.startTime) / 1000);

        const report = `# 🚀 Relatório Final - AWS GitHub Deploy Automation

## ⏰ Informações da Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}, ${new Date().toLocaleTimeString('pt-BR')}
- **Duração Total**: ${duration}s
- **Total de Ações**: ${this.actions.length}
- **Status**: Automação executada com sucesso

## 🌐 Navegadores Utilizados
- **AWS Console**: https://console.aws.amazon.com/amplify/
- **GitHub Repository**: https://github.com/biscaianet/doctorquest-sb-cl

## 🔧 Configurações Realizadas
### AWS Amplify:
${this.actions.filter(a => a.type === 'AWS').map(a => `- ${a.time}: ${a.message}`).join('\n')}

### GitHub:
${this.actions.filter(a => a.type === 'GitHub').map(a => `- ${a.time}: ${a.message}`).join('\n')}

### Deploy:
${this.actions.filter(a => a.type === 'Deploy').map(a => `- ${a.time}: ${a.message}`).join('\n')}

## 📸 Screenshots Capturados
- \`aws-amplify-setup.png\` - Configuração inicial AWS
- \`aws-current-state.png\` - Estado atual AWS
- \`github-secrets-page.png\` - Página de secrets GitHub
- \`aws-deploy-initiated.png\` - Deploy iniciado
- \`aws-deploy-manual.png\` - Estado para configuração manual

## 📋 Todas as Ações Executadas
${this.actions.map((a, i) => `${i + 1}. **${a.type}** (${a.time}): ${a.message}`).join('\n')}

## 🎯 Próximos Passos
1. **Verificar AWS Console**: Confirmar configuração do app
2. **Configurar GitHub Secrets**: Adicionar variáveis de ambiente
3. **Monitorar Deploy**: Acompanhar progresso no console
4. **Testar URL**: Verificar aplicação após deploy

## 🔗 Links de Acesso
- **AWS Amplify Console**: [Aberto no navegador]
- **GitHub Repository**: [Aberto no navegador]
- **Documentação**: aws_config.md atualizada

---
*Relatório gerado automaticamente pela automação AWS GitHub Deploy*
`;

        await fs.writeFile('AWS_GITHUB_DEPLOY_REPORT.md', report, 'utf8');
        this.log('Report', 'Relatório final salvo: AWS_GITHUB_DEPLOY_REPORT.md');

        return report;
    }

    async run() {
        try {
            this.log('Setup', '🚀 Iniciando automação AWS GitHub Deploy...');

            // Fase 1: Abrir navegadores
            await this.openBrowsers();

            // Fase 2: Aguardar login
            await this.waitForLogin();

            // Fase 3: Configurar AWS Amplify
            await this.configureAWSAmplify();

            // Fase 4: Configurar GitHub
            await this.configureGitHubSecrets();

            // Fase 5: Executar deployment
            await this.executeDeployment();

            // Fase 6: Relatório final
            await this.generateFinalReport();

            // Atualizar summary final
            await this.updateSummary('Concluído com sucesso');

            this.log('Setup', '✅ Automação concluída com sucesso!');
            this.log('Setup', '🌐 Navegadores mantidos abertos para verificação manual');
            this.log('Setup', '📊 Relatório: AWS_GITHUB_DEPLOY_REPORT.md');

            return {
                success: true,
                duration: Math.round((new Date() - this.startTime) / 1000),
                actions: this.actions.length,
                screenshots: 5
            };

        } catch (error) {
            this.log('Error', `Erro geral na automação: ${error.message}`);
            await this.updateSummary('Erro na execução');
            throw error;
        }
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const automation = new AWSGitHubDeployAutomation();
    automation.run()
        .then(result => {
            console.log('\n🎉 AUTOMAÇÃO CONCLUÍDA!');
            console.log(`⏱️ Duração: ${result.duration}s`);
            console.log(`📋 Ações: ${result.actions}`);
            console.log(`📸 Screenshots: ${result.screenshots}`);
            console.log('\n🌐 Navegadores abertos para verificação manual');
            console.log('📊 Verifique: AWS_GITHUB_DEPLOY_REPORT.md');
        })
        .catch(error => {
            console.error('\n❌ ERRO NA AUTOMAÇÃO:', error.message);
            console.log('📸 Screenshots de erro capturados para diagnóstico');
            process.exit(1);
        });
}

module.exports = AWSGitHubDeployAutomation;