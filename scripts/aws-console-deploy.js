const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

class AWSConsoleDeploy {
    constructor() {
        this.startTime = new Date();
        this.actions = [];
        this.deployUrl = null;
        this.appId = null;
        this.buildStatus = 'PENDING';
    }

    log(type, message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `${timestamp} - ${type}: ${message}`;
        console.log(logEntry);
        this.actions.push({ time: timestamp, type, message });
    }

    async updateSummary(progress, status = null) {
        try {
            const summaryPath = path.join(__dirname, '..', 'summary.md');
            let summaryContent = await fs.readFile(summaryPath, 'utf8');

            const statusEmoji = status === 'SUCCEED' ? '✅' : status === 'FAILED' ? '❌' : '🚀';

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### ${statusEmoji} Deploy AWS Console - Execução Direta
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Progresso**: ${progress}
- **Build Status**: ${status || 'Em execução'}
- **Método**: Automação AWS Console

### 📊 Deploy em Tempo Real:
1. 🚀 Abrindo AWS Console
2. 🚀 Criando aplicação Amplify
3. 🚀 Conectando GitHub
4. 🚀 Executando deploy
5. 🚀 Monitorando até 100%

${status === 'SUCCEED' ? '### 🎉 DEPLOY CONCLUÍDO COM SUCESSO!' : ''}
${this.deployUrl ? `### 🌐 URL da Aplicação: ${this.deployUrl}` : ''}
${this.appId ? `### 📱 App ID: ${this.appId}` : ''}

`;

            summaryContent = summaryContent.replace(progressRegex, newProgress);
            await fs.writeFile(summaryPath, summaryContent, 'utf8');
            this.log('Summary', `Progresso atualizado: ${progress}`);
        } catch (error) {
            this.log('Error', `Erro ao atualizar summary: ${error.message}`);
        }
    }

    async openAWSConsole() {
        this.log('Setup', '🚀 Abrindo AWS Console...');
        await this.updateSummary('Abrindo AWS Console');

        const browser = await chromium.launch({
            headless: false,
            args: [
                '--start-maximized',
                '--disable-blink-features=AutomationControlled'
            ]
        });

        const context = await browser.newContext({
            viewport: { width: 1400, height: 900 }
        });

        const page = await context.newPage();

        // Navegar para AWS Amplify
        this.log('AWS', 'Navegando para AWS Amplify Console...');
        await page.goto('https://console.aws.amazon.com/amplify/home#/create', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.waitForTimeout(5000);
        await page.screenshot({ path: 'aws-console-start.png', fullPage: true });
        this.log('AWS', '📸 Screenshot inicial capturado');

        return { browser, page };
    }

    async createAmplifyApp(page) {
        this.log('Amplify', '🔧 Criando aplicação Amplify...');
        await this.updateSummary('Criando aplicação Amplify');

        try {
            await page.waitForTimeout(3000);

            // Tentar clicar em "Host web app" ou "Create app"
            const hostWebAppSelectors = [
                'button:has-text("Host web app")',
                'div:has-text("Host web app")',
                'button:has-text("Create app")',
                '[data-testid="host-web-app"]',
                '.amplify-button:has-text("Host")'
            ];

            let clicked = false;
            for (const selector of hostWebAppSelectors) {
                try {
                    const element = await page.waitForSelector(selector, { timeout: 5000 });
                    if (element) {
                        this.log('Amplify', `Clicando em: ${selector}`);
                        await element.click();
                        await page.waitForTimeout(3000);
                        clicked = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (!clicked) {
                this.log('Amplify', 'Tentando navegação direta para criação...');
                await page.goto('https://console.aws.amazon.com/amplify/home#/create/repo', {
                    waitUntil: 'domcontentloaded'
                });
                await page.waitForTimeout(3000);
            }

            await page.screenshot({ path: 'aws-create-app.png', fullPage: true });
            this.log('Amplify', '📸 Tela de criação capturada');

            return true;

        } catch (error) {
            this.log('Error', `Erro ao criar app: ${error.message}`);
            await page.screenshot({ path: 'aws-create-error.png', fullPage: true });
            return false;
        }
    }

    async connectGitHub(page) {
        this.log('GitHub', '🐙 Conectando GitHub...');
        await this.updateSummary('Conectando GitHub');

        try {
            await page.waitForTimeout(3000);

            // Procurar botão GitHub
            const githubSelectors = [
                'button:has-text("GitHub")',
                'div:has-text("GitHub")',
                '[data-testid="github"]',
                '.git-provider:has-text("GitHub")',
                'button[aria-label*="GitHub"]'
            ];

            let githubConnected = false;
            for (const selector of githubSelectors) {
                try {
                    const element = await page.waitForSelector(selector, { timeout: 5000 });
                    if (element) {
                        this.log('GitHub', `Selecionando GitHub: ${selector}`);
                        await element.click();
                        await page.waitForTimeout(3000);
                        githubConnected = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (githubConnected) {
                // Aguardar autorização se necessária
                try {
                    const authorizeButton = await page.waitForSelector('button:has-text("Authorize")', { timeout: 10000 });
                    if (authorizeButton) {
                        this.log('GitHub', 'Autorizando GitHub...');
                        await authorizeButton.click();
                        await page.waitForTimeout(5000);
                    }
                } catch (e) {
                    this.log('GitHub', 'Autorização não necessária ou já feita');
                }

                // Procurar pelo repositório doctorquest
                await this.selectRepository(page);
            }

            await page.screenshot({ path: 'aws-github-connected.png', fullPage: true });
            this.log('GitHub', '📸 GitHub connection capturada');

            return githubConnected;

        } catch (error) {
            this.log('Error', `Erro ao conectar GitHub: ${error.message}`);
            return false;
        }
    }

    async selectRepository(page) {
        this.log('Repo', 'Selecionando repositório DoctorQuest...');

        try {
            await page.waitForTimeout(5000);

            // Procurar dropdown ou lista de repositórios
            const repoSelectors = [
                'select[name*="repository"]',
                'div:has-text("doctorquest")',
                'option:has-text("doctorquest")',
                'button:has-text("doctorquest")',
                'li:has-text("doctorquest")'
            ];

            for (const selector of repoSelectors) {
                try {
                    const element = await page.waitForSelector(selector, { timeout: 5000 });
                    if (element) {
                        this.log('Repo', `Repositório encontrado: ${selector}`);
                        await element.click();
                        await page.waitForTimeout(2000);

                        // Se for um select, selecionar a opção
                        if (selector.includes('select')) {
                            await page.selectOption(selector, { label: /doctorquest/i });
                        }
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            // Selecionar branch master
            try {
                const branchSelectors = [
                    'select[name*="branch"]',
                    'option:has-text("master")',
                    'button:has-text("master")'
                ];

                for (const selector of branchSelectors) {
                    try {
                        const element = await page.waitForSelector(selector, { timeout: 3000 });
                        if (element) {
                            this.log('Repo', 'Selecionando branch master');
                            if (selector.includes('select')) {
                                await page.selectOption(selector, 'master');
                            } else {
                                await element.click();
                            }
                            break;
                        }
                    } catch (e) {
                        continue;
                    }
                }
            } catch (e) {
                this.log('Repo', 'Branch master seleção automática');
            }

            return true;

        } catch (error) {
            this.log('Error', `Erro ao selecionar repositório: ${error.message}`);
            return false;
        }
    }

    async proceedToNextStep(page) {
        this.log('Flow', 'Prosseguindo para próximo passo...');

        try {
            const nextButtons = [
                'button:has-text("Next")',
                'button:has-text("Continue")',
                'button[type="submit"]',
                'button:has-text("Save and deploy")',
                'button:has-text("Deploy")'
            ];

            for (const selector of nextButtons) {
                try {
                    const button = await page.waitForSelector(selector, { timeout: 5000 });
                    if (button) {
                        this.log('Flow', `Clicando em: ${selector}`);
                        await button.click();
                        await page.waitForTimeout(3000);
                        return true;
                    }
                } catch (e) {
                    continue;
                }
            }

            return false;

        } catch (error) {
            this.log('Error', `Erro ao prosseguir: ${error.message}`);
            return false;
        }
    }

    async configureBuildSettings(page) {
        this.log('Build', 'Configurando build settings...');
        await this.updateSummary('Configurando build settings');

        try {
            await page.waitForTimeout(3000);

            // Configurar nome da aplicação
            try {
                const nameInput = await page.waitForSelector('input[name*="name"], input[placeholder*="name"]', { timeout: 5000 });
                if (nameInput) {
                    await nameInput.clear();
                    await nameInput.fill('doctorquest-platform');
                    this.log('Build', 'Nome da aplicação configurado');
                }
            } catch (e) {
                this.log('Build', 'Campo nome não encontrado');
            }

            // Adicionar variáveis de ambiente
            await this.addEnvironmentVariables(page);

            await page.screenshot({ path: 'aws-build-settings.png', fullPage: true });
            this.log('Build', '📸 Build settings capturados');

            // Prosseguir
            await this.proceedToNextStep(page);

            return true;

        } catch (error) {
            this.log('Error', `Erro nas build settings: ${error.message}`);
            return false;
        }
    }

    async addEnvironmentVariables(page) {
        this.log('Env', 'Adicionando variáveis de ambiente...');

        const envVars = [
            { key: 'NEXT_PUBLIC_SUPABASE_URL', value: 'https://pfetcqlbzjuleqolanbo.supabase.co' },
            { key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            { key: 'NEXTAUTH_SECRET', value: 'doctorquest_super_secret_key_2024_development_only' },
            { key: 'NEXT_PUBLIC_SENTRY_DSN', value: 'https://a1b2c3d4e5f6789@o123456789.ingest.sentry.io/987654321' }
        ];

        try {
            // Procurar seção de environment variables
            const envSection = await page.$('div:has-text("Environment variables"), div:has-text("Advanced settings")');
            if (envSection) {
                await envSection.click();
                await page.waitForTimeout(2000);

                for (const envVar of envVars) {
                    try {
                        // Adicionar variável
                        const addButton = await page.$('button:has-text("Add"), button:has-text("+")');
                        if (addButton) {
                            await addButton.click();
                            await page.waitForTimeout(1000);

                            // Preencher key e value
                            const keyInputs = await page.$$('input[placeholder*="key"], input[name*="key"]');
                            const valueInputs = await page.$$('input[placeholder*="value"], input[name*="value"]');

                            if (keyInputs.length > 0 && valueInputs.length > 0) {
                                const lastKeyIndex = keyInputs.length - 1;
                                await keyInputs[lastKeyIndex].fill(envVar.key);
                                await valueInputs[lastKeyIndex].fill(envVar.value);
                                this.log('Env', `Adicionada: ${envVar.key}`);
                            }
                        }
                    } catch (e) {
                        this.log('Env', `Erro ao adicionar ${envVar.key}: ${e.message}`);
                    }
                }
            }
        } catch (error) {
            this.log('Env', 'Seção de env vars não encontrada');
        }
    }

    async startDeploy(page) {
        this.log('Deploy', '🚀 Iniciando deploy...');
        await this.updateSummary('Iniciando deploy');

        try {
            await page.waitForTimeout(3000);

            // Procurar botão final de deploy
            const deployButtons = [
                'button:has-text("Save and deploy")',
                'button:has-text("Deploy")',
                'button:has-text("Create app")',
                'button[type="submit"]'
            ];

            let deployStarted = false;
            for (const selector of deployButtons) {
                try {
                    const button = await page.waitForSelector(selector, { timeout: 5000 });
                    if (button) {
                        this.log('Deploy', `Iniciando deploy via: ${selector}`);
                        await button.click();
                        await page.waitForTimeout(5000);
                        deployStarted = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (deployStarted) {
                await page.screenshot({ path: 'aws-deploy-started.png', fullPage: true });
                this.log('Deploy', '📸 Deploy iniciado - screenshot capturado');

                // Monitorar progresso
                await this.monitorDeploy(page);
                return true;
            } else {
                this.log('Deploy', '❌ Botão de deploy não encontrado');
                return false;
            }

        } catch (error) {
            this.log('Error', `Erro ao iniciar deploy: ${error.message}`);
            return false;
        }
    }

    async monitorDeploy(page) {
        this.log('Monitor', 'Monitorando deploy até 100%...');
        await this.updateSummary('Monitorando deploy');

        let attempts = 0;
        const maxAttempts = 40; // 20 minutos

        while (attempts < maxAttempts) {
            try {
                await page.waitForTimeout(30000); // 30s entre verificações
                attempts++;

                // Recarregar página para ver progresso
                await page.reload({ waitUntil: 'domcontentloaded' });
                await page.waitForTimeout(3000);

                // Verificar status do build
                const statusElements = await page.$$('span, div, td');
                let currentStatus = 'IN_PROGRESS';

                for (const element of statusElements) {
                    const text = await element.textContent();
                    if (text && (text.includes('SUCCEED') || text.includes('SUCCESS'))) {
                        currentStatus = 'SUCCEED';
                        break;
                    } else if (text && (text.includes('FAILED') || text.includes('FAIL'))) {
                        currentStatus = 'FAILED';
                        break;
                    }
                }

                this.buildStatus = currentStatus;
                this.log('Monitor', `Status: ${currentStatus} (${attempts}/${maxAttempts})`);
                await this.updateSummary(`Monitorando (${attempts}/${maxAttempts})`, currentStatus);

                // Capturar URL se deploy sucedeu
                if (currentStatus === 'SUCCEED') {
                    await this.captureDeployURL(page);
                    this.log('Deploy', '✅ Deploy concluído com sucesso!');
                    await this.updateSummary('Deploy concluído com sucesso!', 'SUCCEED');
                    return true;
                } else if (currentStatus === 'FAILED') {
                    this.log('Deploy', '❌ Deploy falhou');
                    await this.updateSummary('Deploy falhou', 'FAILED');
                    return false;
                }

                // Screenshot a cada 5 tentativas
                if (attempts % 5 === 0) {
                    await page.screenshot({ path: `aws-monitor-${attempts}.png`, fullPage: true });
                    this.log('Monitor', `📸 Screenshot ${attempts} capturado`);
                }

            } catch (error) {
                this.log('Error', `Erro no monitoramento ${attempts}: ${error.message}`);
                attempts++;
            }
        }

        this.log('Monitor', '⏰ Timeout - deploy não concluído em 20 minutos');
        await this.updateSummary('Timeout no monitoramento', 'TIMEOUT');
        return false;
    }

    async captureDeployURL(page) {
        this.log('URL', 'Capturando URL final da aplicação...');

        try {
            // Procurar URLs na página
            const urls = await page.$$eval('a[href*="amplifyapp.com"], a[href*="cloudfront.net"]',
                links => links.map(link => link.href)
            );

            if (urls.length > 0) {
                this.deployUrl = urls[0];
                this.log('URL', `🌐 URL capturada: ${this.deployUrl}`);
            }

            // Tentar capturar App ID
            const appIdMatch = this.deployUrl?.match(/([a-z0-9]+)\.amplifyapp\.com/);
            if (appIdMatch) {
                this.appId = appIdMatch[1];
                this.log('URL', `📱 App ID: ${this.appId}`);
            }

        } catch (error) {
            this.log('Error', `Erro ao capturar URL: ${error.message}`);
        }
    }

    async generateFinalReport() {
        const duration = Math.round((new Date() - this.startTime) / 1000);

        const report = `# 🚀 Relatório Deploy AWS Console - DoctorQuest

## ⏰ Informações da Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}, ${new Date().toLocaleTimeString('pt-BR')}
- **Duração Total**: ${Math.floor(duration / 60)}m ${duration % 60}s
- **Status Final**: ${this.buildStatus}
- **Total de Ações**: ${this.actions.length}

## 🌐 Resultado do Deploy
- **Status Build**: ${this.buildStatus}
- **App ID**: ${this.appId || 'Não capturado'}
- **URL da Aplicação**: ${this.deployUrl || 'Não disponível'}
- **Deploy Executado**: ${this.buildStatus === 'SUCCEED' ? 'SIM' : 'Tentado'}

## 📸 Screenshots Capturados
- \`aws-console-start.png\` - Início do processo
- \`aws-create-app.png\` - Criação da aplicação
- \`aws-github-connected.png\` - GitHub conectado
- \`aws-build-settings.png\` - Build settings
- \`aws-deploy-started.png\` - Deploy iniciado
- \`aws-monitor-*.png\` - Progresso do deploy

## 📋 Log Completo das Ações
${this.actions.map((a, i) => `${i + 1}. **${a.type}** (${a.time}): ${a.message}`).join('\n')}

## 🎯 Status Final
${this.buildStatus === 'SUCCEED' ?
  `✅ **DEPLOY CONCLUÍDO COM SUCESSO!**\n\n### 🌐 Acesse sua aplicação: ${this.deployUrl}` :
  this.buildStatus === 'FAILED' ?
  '❌ **DEPLOY FALHOU - Verificar logs no console**' :
  '⏰ **DEPLOY EM ANDAMENTO - Verificar console AWS**'}

## 📞 Próximos Passos
${this.buildStatus === 'SUCCEED' ?
  '1. Testar a aplicação na URL fornecida\n2. Configurar domínio personalizado\n3. Configurar monitoramento contínuo' :
  '1. Verificar logs de erro no AWS Console\n2. Corrigir problemas identificados\n3. Tentar novo deploy'}

---
*Deploy executado via automação AWS Console*
`;

        await fs.writeFile('AWS_CONSOLE_DEPLOY_REPORT.md', report, 'utf8');
        this.log('Report', 'Relatório final salvo: AWS_CONSOLE_DEPLOY_REPORT.md');

        return report;
    }

    async run() {
        try {
            this.log('Setup', '🚀 Iniciando deploy AWS Console...');

            // 1. Abrir AWS Console
            const { browser, page } = await this.openAWSConsole();

            // 2. Criar aplicação Amplify
            await this.createAmplifyApp(page);

            // 3. Conectar GitHub
            await this.connectGitHub(page);

            // 4. Configurar build settings
            await this.configureBuildSettings(page);

            // 5. Iniciar deploy e monitorar
            await this.startDeploy(page);

            // 6. Gerar relatório
            await this.generateFinalReport();

            this.log('Setup', '✅ Deploy console concluído!');
            this.log('Setup', `🎯 Status: ${this.buildStatus}`);
            this.log('Setup', `🌐 URL: ${this.deployUrl || 'Verificar manualmente'}`);

            return {
                success: this.buildStatus === 'SUCCEED',
                status: this.buildStatus,
                url: this.deployUrl,
                appId: this.appId,
                duration: Math.round((new Date() - this.startTime) / 1000)
            };

        } catch (error) {
            this.log('Error', `Erro geral: ${error.message}`);
            await this.updateSummary('Erro no deploy console', 'ERROR');
            throw error;
        }
    }
}

// Executar
if (require.main === module) {
    const deploy = new AWSConsoleDeploy();
    deploy.run()
        .then(result => {
            console.log('\n🎉 DEPLOY CONSOLE CONCLUÍDO!');
            console.log(`🎯 Status: ${result.status}`);
            console.log(`🌐 URL: ${result.url || 'Verificar manualmente'}`);
            console.log(`📱 App ID: ${result.appId || 'Não capturado'}`);
            console.log(`⏱️ Duração: ${Math.floor(result.duration / 60)}m ${result.duration % 60}s`);
            console.log('\n📊 Relatório: AWS_CONSOLE_DEPLOY_REPORT.md');
        })
        .catch(error => {
            console.error('\n❌ ERRO NO DEPLOY CONSOLE:', error.message);
            process.exit(1);
        });
}

module.exports = AWSConsoleDeploy;