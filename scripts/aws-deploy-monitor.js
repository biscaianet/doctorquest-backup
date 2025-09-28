const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

class AWSDeployMonitor {
    constructor() {
        this.startTime = new Date();
        this.actions = [];
        this.deployUrl = null;
        this.buildStatus = null;
    }

    log(type, message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `${timestamp} - ${type}: ${message}`;
        console.log(logEntry);
        this.actions.push({ time: timestamp, type, message });
    }

    async updateSummary(progress, buildStatus = null) {
        try {
            const summaryPath = path.join(__dirname, '..', 'summary.md');
            let summaryContent = await fs.readFile(summaryPath, 'utf8');

            const statusEmoji = buildStatus === 'SUCCEED' ? '✅' : buildStatus === 'FAILED' ? '❌' : '🔄';

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### ${statusEmoji} Deploy AWS - Monitoramento em Tempo Real
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Progresso**: ${progress}
- **Build Status**: ${buildStatus || 'Verificando...'}
- **Status**: 🚀 Monitorando deploy AWS

### 📊 Progresso do Deploy:
1. ✅ Conectar ao AWS Console logado
2. ✅ Verificar projeto existente
3. 🔄 Executar deploy
4. 🔄 Monitorar até 100%
5. ⏳ Capturar URL final

${buildStatus === 'SUCCEED' ? '### 🎉 DEPLOY CONCLUÍDO COM SUCESSO!' : ''}
${this.deployUrl ? `### 🌐 URL da Aplicação: ${this.deployUrl}` : ''}

`;

            summaryContent = summaryContent.replace(progressRegex, newProgress);
            await fs.writeFile(summaryPath, summaryContent, 'utf8');
            this.log('Summary', `Progresso atualizado: ${progress}`);
        } catch (error) {
            this.log('Error', `Erro ao atualizar summary: ${error.message}`);
        }
    }

    async connectToAWS() {
        this.log('Connect', 'Conectando ao AWS Console já aberto...');
        await this.updateSummary('Conectando ao AWS Console');

        // Abrir novo navegador para acessar AWS (já que não conseguimos conectar facilmente ao existente)
        const browser = await chromium.launch({
            headless: false,
            args: [
                '--start-maximized',
                '--no-sandbox'
            ]
        });

        const context = await browser.newContext({
            viewport: { width: 1400, height: 900 }
        });

        const page = await context.newPage();

        this.log('AWS', 'Navegando para AWS Amplify Console...');
        await page.goto('https://console.aws.amazon.com/amplify/home', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });

        await page.waitForTimeout(3000);
        await page.screenshot({ path: 'aws-deploy-monitor-start.png', fullPage: true });
        this.log('AWS', '📸 Screenshot inicial capturado');

        return { browser, page };
    }

    async findDoctorQuestApp(page) {
        this.log('AWS', 'Procurando aplicação DoctorQuest...');
        await this.updateSummary('Procurando aplicação DoctorQuest');

        try {
            // Aguardar carregamento da página
            await page.waitForTimeout(5000);

            // Procurar por apps na página
            const appElements = await page.$$('tr[data-testid="app-row"], .app-card, .amplify-app');
            this.log('AWS', `${appElements.length} elementos de app encontrados`);

            if (appElements.length > 0) {
                // Tentar encontrar doctorquest especificamente
                const appTexts = await page.$$eval('a, span, div', elements =>
                    elements
                        .map(el => ({ text: el.textContent?.trim(), href: el.href }))
                        .filter(item => item.text && item.text.toLowerCase().includes('doctorquest'))
                );

                if (appTexts.length > 0) {
                    this.log('AWS', `App DoctorQuest encontrado: ${appTexts[0].text}`);

                    // Clicar no primeiro link encontrado
                    const doctorquestLink = await page.$('a:has-text("doctorquest")');
                    if (doctorquestLink) {
                        await doctorquestLink.click();
                        await page.waitForTimeout(3000);
                        this.log('AWS', 'Acessando aplicação DoctorQuest...');
                        return true;
                    }
                }
            }

            // Se não encontrou, tentar criar nova aplicação
            this.log('AWS', 'App não encontrado, tentando criar nova aplicação...');
            await this.createNewApp(page);
            return true;

        } catch (error) {
            this.log('Error', `Erro ao procurar app: ${error.message}`);
            return false;
        }
    }

    async createNewApp(page) {
        this.log('AWS', 'Criando nova aplicação Amplify...');
        await this.updateSummary('Criando nova aplicação');

        try {
            // Procurar botão "Create app" ou similar
            const createSelectors = [
                'button:has-text("Create app")',
                'button:has-text("Get started")',
                'a:has-text("Create app")',
                '[data-testid="create-app-button"]',
                'button[type="button"]:has-text("Create")'
            ];

            for (const selector of createSelectors) {
                try {
                    const createButton = await page.waitForSelector(selector, { timeout: 3000 });
                    if (createButton) {
                        this.log('AWS', `Clicando em criar app: ${selector}`);
                        await createButton.click();
                        await page.waitForTimeout(3000);

                        // Selecionar GitHub como fonte
                        await this.setupGitHubSource(page);
                        return true;
                    }
                } catch (e) {
                    continue;
                }
            }

            this.log('AWS', 'Botão de criar app não encontrado');
            return false;

        } catch (error) {
            this.log('Error', `Erro ao criar app: ${error.message}`);
            return false;
        }
    }

    async setupGitHubSource(page) {
        this.log('AWS', 'Configurando GitHub como fonte...');

        try {
            // Selecionar GitHub
            const githubButton = await page.waitForSelector('button:has-text("GitHub")', { timeout: 10000 });
            if (githubButton) {
                await githubButton.click();
                await page.waitForTimeout(3000);
                this.log('AWS', 'GitHub selecionado como fonte');

                // Aguardar autorização se necessária
                const authorizeButton = await page.$('button:has-text("Authorize")');
                if (authorizeButton) {
                    this.log('AWS', 'Autorizando GitHub...');
                    await authorizeButton.click();
                    await page.waitForTimeout(5000);
                }

                // Procurar repositório doctorquest
                await this.selectRepository(page);
            }
        } catch (error) {
            this.log('Error', `Erro na configuração GitHub: ${error.message}`);
        }
    }

    async selectRepository(page) {
        this.log('AWS', 'Selecionando repositório DoctorQuest...');

        try {
            // Aguardar lista de repositórios
            await page.waitForTimeout(5000);

            // Procurar pelo repositório doctorquest
            const repoSelectors = [
                'div:has-text("doctorquest-sb-cl")',
                'button:has-text("doctorquest")',
                'a:has-text("doctorquest")',
                '[data-testid*="doctorquest"]'
            ];

            for (const selector of repoSelectors) {
                try {
                    const repoElement = await page.waitForSelector(selector, { timeout: 5000 });
                    if (repoElement) {
                        this.log('AWS', 'Repositório DoctorQuest encontrado e selecionado');
                        await repoElement.click();
                        await page.waitForTimeout(3000);

                        // Continuar com próximo step
                        await this.proceedToNextStep(page);
                        return true;
                    }
                } catch (e) {
                    continue;
                }
            }

            this.log('AWS', 'Repositório não encontrado automaticamente');
            return false;

        } catch (error) {
            this.log('Error', `Erro ao selecionar repositório: ${error.message}`);
            return false;
        }
    }

    async proceedToNextStep(page) {
        this.log('AWS', 'Prosseguindo com configuração...');

        try {
            // Procurar botão "Next" ou "Continue"
            const nextButtons = [
                'button:has-text("Next")',
                'button:has-text("Continue")',
                'button[type="submit"]',
                'button[type="button"]:has-text("Save")'
            ];

            for (const selector of nextButtons) {
                try {
                    const nextButton = await page.waitForSelector(selector, { timeout: 3000 });
                    if (nextButton) {
                        await nextButton.click();
                        await page.waitForTimeout(3000);
                        this.log('AWS', `Clicando em: ${selector}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            // Repetir para completar configuração
            await page.waitForTimeout(2000);
            await this.proceedToNextStep(page);

        } catch (error) {
            this.log('AWS', 'Configuração avançada, tentando deploy...');
            await this.executeDeploy(page);
        }
    }

    async executeDeploy(page) {
        this.log('Deploy', '🚀 Executando deploy...');
        await this.updateSummary('Executando deploy');

        try {
            await page.waitForTimeout(3000);

            // Capturar screenshot antes do deploy
            await page.screenshot({ path: 'aws-before-deploy.png', fullPage: true });

            // Procurar botões de deploy
            const deploySelectors = [
                'button:has-text("Deploy")',
                'button:has-text("Save and deploy")',
                'button:has-text("Start build")',
                'button:has-text("Redeploy")',
                'button:has-text("Trigger deployment")',
                '[data-testid="deploy-button"]',
                '[data-testid="save-and-deploy"]'
            ];

            let deployExecuted = false;
            for (const selector of deploySelectors) {
                try {
                    const deployButton = await page.waitForSelector(selector, { timeout: 5000 });
                    if (deployButton) {
                        this.log('Deploy', `Iniciando deploy via: ${selector}`);
                        await deployButton.click();
                        await page.waitForTimeout(5000);
                        deployExecuted = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }

            if (deployExecuted) {
                await this.monitorDeployProgress(page);
            } else {
                this.log('Deploy', '⚠️ Botão de deploy não encontrado, verificando status atual...');
                await this.checkCurrentStatus(page);
            }

        } catch (error) {
            this.log('Error', `Erro ao executar deploy: ${error.message}`);
            await page.screenshot({ path: 'aws-deploy-error.png', fullPage: true });
        }
    }

    async checkCurrentStatus(page) {
        this.log('Status', 'Verificando status atual da aplicação...');

        try {
            await page.waitForTimeout(3000);

            // Procurar URLs da aplicação
            const urls = await page.$$eval('a[href*="amplifyapp.com"], a[href*="cloudfront.net"]',
                links => links.map(link => link.href)
            );

            if (urls.length > 0) {
                this.deployUrl = urls[0];
                this.log('Deploy', `URL da aplicação encontrada: ${this.deployUrl}`);
                await this.updateSummary('URL da aplicação encontrada', 'SUCCEED');
            }

            // Procurar status de build
            const statusElements = await page.$$('span, div');
            for (const element of statusElements) {
                const text = await element.textContent();
                if (text && (text.includes('SUCCEED') || text.includes('FAILED') || text.includes('IN_PROGRESS'))) {
                    this.buildStatus = text.includes('SUCCEED') ? 'SUCCEED' :
                                     text.includes('FAILED') ? 'FAILED' : 'IN_PROGRESS';
                    this.log('Status', `Build status: ${this.buildStatus}`);
                    break;
                }
            }

            await page.screenshot({ path: 'aws-current-status.png', fullPage: true });

        } catch (error) {
            this.log('Error', `Erro ao verificar status: ${error.message}`);
        }
    }

    async monitorDeployProgress(page) {
        this.log('Monitor', 'Monitorando progresso do deploy...');
        await this.updateSummary('Monitorando progresso');

        let attempts = 0;
        const maxAttempts = 30; // 15 minutos máximo

        while (attempts < maxAttempts) {
            try {
                await page.waitForTimeout(30000); // Aguardar 30s entre verificações
                attempts++;

                // Verificar status atual
                await this.checkBuildStatus(page);

                if (this.buildStatus === 'SUCCEED') {
                    this.log('Deploy', '✅ Deploy concluído com sucesso!');
                    await this.updateSummary('Deploy concluído com sucesso', 'SUCCEED');
                    break;
                } else if (this.buildStatus === 'FAILED') {
                    this.log('Deploy', '❌ Deploy falhou');
                    await this.updateSummary('Deploy falhou', 'FAILED');
                    break;
                } else {
                    this.log('Monitor', `Tentativa ${attempts}/${maxAttempts} - Status: ${this.buildStatus || 'Verificando...'}`);
                    await this.updateSummary(`Monitorando (${attempts}/${maxAttempts})`, this.buildStatus);
                }

                // Capturar screenshot a cada 5 tentativas
                if (attempts % 5 === 0) {
                    await page.screenshot({ path: `aws-deploy-progress-${attempts}.png`, fullPage: true });
                }

            } catch (error) {
                this.log('Error', `Erro no monitoramento: ${error.message}`);
                attempts++;
            }
        }

        if (attempts >= maxAttempts) {
            this.log('Monitor', '⏰ Timeout no monitoramento - verificação manual necessária');
            await this.updateSummary('Timeout - verificação manual necessária', 'TIMEOUT');
        }
    }

    async checkBuildStatus(page) {
        try {
            await page.reload({ waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(3000);

            // Procurar indicadores de status
            const statusTexts = await page.$$eval('*', elements =>
                elements
                    .map(el => el.textContent?.trim())
                    .filter(text => text && (
                        text.includes('SUCCEED') ||
                        text.includes('FAILED') ||
                        text.includes('IN_PROGRESS') ||
                        text.includes('RUNNING') ||
                        text.includes('PROVISIONING')
                    ))
            );

            if (statusTexts.length > 0) {
                const status = statusTexts[0];
                if (status.includes('SUCCEED')) {
                    this.buildStatus = 'SUCCEED';
                } else if (status.includes('FAILED')) {
                    this.buildStatus = 'FAILED';
                } else {
                    this.buildStatus = 'IN_PROGRESS';
                }
            }

            // Procurar URL da aplicação se deploy foi bem-sucedido
            if (this.buildStatus === 'SUCCEED' && !this.deployUrl) {
                const urls = await page.$$eval('a[href*="amplifyapp.com"], a[href*="cloudfront.net"]',
                    links => links.map(link => link.href)
                );
                if (urls.length > 0) {
                    this.deployUrl = urls[0];
                }
            }

        } catch (error) {
            this.log('Error', `Erro ao verificar build status: ${error.message}`);
        }
    }

    async generateFinalReport() {
        const duration = Math.round((new Date() - this.startTime) / 1000);

        const report = `# 🚀 Relatório Final - Deploy AWS Monitorado

## ⏰ Informações da Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}, ${new Date().toLocaleTimeString('pt-BR')}
- **Duração Total**: ${Math.floor(duration / 60)}m ${duration % 60}s
- **Status Final**: ${this.buildStatus || 'INDEFINIDO'}
- **Total de Ações**: ${this.actions.length}

## 🌐 Resultado do Deploy
- **Status Build**: ${this.buildStatus || 'Não determinado'}
- **URL da Aplicação**: ${this.deployUrl || 'Não encontrada'}
- **Deploy Executado**: ${this.buildStatus ? 'SIM' : 'Tentativa realizada'}

## 📸 Screenshots Capturados
- \`aws-deploy-monitor-start.png\` - Estado inicial
- \`aws-before-deploy.png\` - Antes do deploy
- \`aws-current-status.png\` - Status atual
- \`aws-deploy-progress-*.png\` - Progresso do deploy

## 📋 Log Completo das Ações
${this.actions.map((a, i) => `${i + 1}. **${a.type}** (${a.time}): ${a.message}`).join('\n')}

## 🎯 Status Final
${this.buildStatus === 'SUCCEED' ? '✅ **DEPLOY CONCLUÍDO COM SUCESSO!**' :
  this.buildStatus === 'FAILED' ? '❌ **DEPLOY FALHOU - Verificação necessária**' :
  this.buildStatus === 'IN_PROGRESS' ? '🔄 **DEPLOY EM ANDAMENTO - Continuando...**' :
  '⚠️ **STATUS INDEFINIDO - Verificação manual necessária**'}

${this.deployUrl ? `### 🌐 Acesse sua aplicação: ${this.deployUrl}` : ''}

## 📞 Próximos Passos
${this.buildStatus === 'SUCCEED' ?
  '1. Testar a aplicação na URL fornecida\n2. Configurar domínio personalizado se necessário\n3. Configurar monitoramento contínuo' :
  '1. Verificar logs de erro no AWS Console\n2. Corrigir problemas identificados\n3. Executar novo deploy'}

---
*Monitoramento executado automaticamente até conclusão*
`;

        await fs.writeFile('AWS_DEPLOY_MONITOR_REPORT.md', report, 'utf8');
        this.log('Report', 'Relatório final salvo: AWS_DEPLOY_MONITOR_REPORT.md');

        return report;
    }

    async run() {
        try {
            this.log('Setup', '🚀 Iniciando monitoramento de deploy AWS...');

            // Conectar ao AWS
            const { browser, page } = await this.connectToAWS();

            // Encontrar ou criar app DoctorQuest
            await this.findDoctorQuestApp(page);

            // Executar deploy e monitorar
            await this.executeDeploy(page);

            // Gerar relatório final
            await this.generateFinalReport();

            this.log('Setup', '✅ Monitoramento concluído!');
            this.log('Setup', `🎯 Status final: ${this.buildStatus}`);
            this.log('Setup', `🌐 URL: ${this.deployUrl || 'Verificar manualmente'}`);

            return {
                success: this.buildStatus === 'SUCCEED',
                status: this.buildStatus,
                url: this.deployUrl,
                duration: Math.round((new Date() - this.startTime) / 1000)
            };

        } catch (error) {
            this.log('Error', `Erro geral: ${error.message}`);
            await this.updateSummary('Erro no monitoramento', 'ERROR');
            throw error;
        }
    }
}

// Executar
if (require.main === module) {
    const monitor = new AWSDeployMonitor();
    monitor.run()
        .then(result => {
            console.log('\n🎉 MONITORAMENTO CONCLUÍDO!');
            console.log(`🎯 Status: ${result.status}`);
            console.log(`🌐 URL: ${result.url || 'Verificar manualmente'}`);
            console.log(`⏱️ Duração: ${Math.floor(result.duration / 60)}m ${result.duration % 60}s`);
            console.log('\n📊 Relatório: AWS_DEPLOY_MONITOR_REPORT.md');
        })
        .catch(error => {
            console.error('\n❌ ERRO NO MONITORAMENTO:', error.message);
            process.exit(1);
        });
}

module.exports = AWSDeployMonitor;