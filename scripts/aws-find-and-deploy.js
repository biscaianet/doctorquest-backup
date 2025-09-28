const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

class AWSFindAndDeploy {
    constructor() {
        this.startTime = new Date();
        this.actions = [];
        this.deployUrl = null;
        this.appId = null;
        this.buildStatus = 'SEARCHING';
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

            const statusEmoji = status === 'SUCCEED' ? '✅' : status === 'FAILED' ? '❌' : status === 'IN_PROGRESS' ? '🔄' : '🔍';

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### ${statusEmoji} Deploy AWS - Busca e Execução Final
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Progresso**: ${progress}
- **Build Status**: ${status || 'Procurando aplicação'}
- **Método**: Busca automática + Deploy

### 🔍 Verificação Final:
1. 🔍 Procurando aplicação criada
2. 🚀 Iniciando deploy se encontrada
3. ⏱️ Monitorando até 100%
4. 🌐 Capturando URL final

${status === 'SUCCEED' ? '### 🎉 DEPLOY FINALMENTE CONCLUÍDO!' : ''}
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
        this.log('Setup', '🔍 Procurando aplicação AWS criada...');
        await this.updateSummary('Procurando aplicação criada');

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

        // Navegar para lista de apps Amplify
        this.log('AWS', 'Navegando para lista de aplicações Amplify...');
        await page.goto('https://console.aws.amazon.com/amplify/home', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.waitForTimeout(5000);
        await page.screenshot({ path: 'aws-find-apps.png', fullPage: true });
        this.log('AWS', '📸 Lista de apps capturada');

        return { browser, page };
    }

    async findAmplifyApp(page) {
        this.log('Search', 'Procurando aplicação DoctorQuest...');
        await this.updateSummary('Procurando DoctorQuest app');

        try {
            await page.waitForTimeout(3000);

            // Procurar por apps na lista
            const appElements = await page.$$('tr[data-testid="app-row"], .amplify-card, .app-card, a[href*="/apps/"], div[data-testid*="app"]');
            this.log('Search', `${appElements.length} elementos de app encontrados`);

            if (appElements.length > 0) {
                // Procurar especificamente por DoctorQuest
                const allLinks = await page.$$eval('a', links =>
                    links.map(link => ({
                        href: link.href,
                        text: link.textContent?.toLowerCase().trim()
                    }))
                    .filter(link => link.text && (
                        link.text.includes('doctorquest') ||
                        link.text.includes('doctorquest-platform') ||
                        link.href.includes('/apps/')
                    ))
                );

                this.log('Search', `${allLinks.length} links relacionados encontrados`);

                if (allLinks.length > 0) {
                    const appLink = allLinks[0];
                    this.log('Search', `✅ App encontrado: ${appLink.text} - ${appLink.href}`);

                    // Extrair App ID da URL
                    const appIdMatch = appLink.href.match(/\/apps\/([a-z0-9]+)/);
                    if (appIdMatch) {
                        this.appId = appIdMatch[1];
                        this.log('Search', `📱 App ID extraído: ${this.appId}`);
                    }

                    // Navegar para o app
                    await page.goto(appLink.href, { waitUntil: 'domcontentloaded' });
                    await page.waitForTimeout(3000);

                    await page.screenshot({ path: 'aws-app-found.png', fullPage: true });
                    this.log('Search', '📸 App encontrado - screenshot capturado');

                    return true;
                }
            }

            // Se não encontrou, procurar por qualquer app recente
            const recentApps = await page.$$('a[href*="/apps/"]');
            if (recentApps.length > 0) {
                this.log('Search', 'Tentando app mais recente...');
                const firstApp = recentApps[0];
                const href = await firstApp.getAttribute('href');

                if (href) {
                    const appIdMatch = href.match(/\/apps\/([a-z0-9]+)/);
                    if (appIdMatch) {
                        this.appId = appIdMatch[1];
                        this.log('Search', `📱 App ID do app recente: ${this.appId}`);
                    }

                    await firstApp.click();
                    await page.waitForTimeout(3000);
                    return true;
                }
            }

            this.log('Search', '❌ Nenhuma aplicação encontrada');
            return false;

        } catch (error) {
            this.log('Error', `Erro na busca: ${error.message}`);
            return false;
        }
    }

    async checkDeployStatus(page) {
        this.log('Status', 'Verificando status do deploy...');
        await this.updateSummary('Verificando status do deploy');

        try {
            await page.waitForTimeout(3000);

            // Verificar se já tem deploy em andamento
            const statusElements = await page.$$eval('*', elements =>
                elements
                    .map(el => el.textContent?.trim())
                    .filter(text => text && (
                        text.includes('SUCCEED') ||
                        text.includes('FAILED') ||
                        text.includes('IN_PROGRESS') ||
                        text.includes('RUNNING') ||
                        text.includes('PROVISIONING') ||
                        text.includes('BUILDING')
                    ))
            );

            if (statusElements.length > 0) {
                const status = statusElements[0];
                this.buildStatus = status.includes('SUCCEED') ? 'SUCCEED' :
                                 status.includes('FAILED') ? 'FAILED' : 'IN_PROGRESS';

                this.log('Status', `Status encontrado: ${this.buildStatus}`);

                if (this.buildStatus === 'SUCCEED') {
                    await this.captureDeployURL(page);
                    return 'COMPLETED';
                } else if (this.buildStatus === 'IN_PROGRESS') {
                    return 'MONITORING';
                } else if (this.buildStatus === 'FAILED') {
                    return 'FAILED';
                }
            }

            // Se não tem status, procurar botão de deploy
            return await this.tryStartDeploy(page);

        } catch (error) {
            this.log('Error', `Erro ao verificar status: ${error.message}`);
            return 'ERROR';
        }
    }

    async tryStartDeploy(page) {
        this.log('Deploy', 'Tentando iniciar deploy...');

        try {
            const deployButtons = [
                'button:has-text("Deploy")',
                'button:has-text("Redeploy")',
                'button:has-text("Start build")',
                'button:has-text("Trigger deployment")',
                '[data-testid="deploy-button"]',
                '[aria-label*="deploy"]'
            ];

            for (const selector of deployButtons) {
                try {
                    const button = await page.waitForSelector(selector, { timeout: 3000 });
                    if (button) {
                        this.log('Deploy', `Iniciando deploy via: ${selector}`);
                        await button.click();
                        await page.waitForTimeout(3000);

                        this.buildStatus = 'IN_PROGRESS';
                        await page.screenshot({ path: 'aws-deploy-triggered.png', fullPage: true });
                        this.log('Deploy', '📸 Deploy iniciado - screenshot capturado');

                        return 'MONITORING';
                    }
                } catch (e) {
                    continue;
                }
            }

            this.log('Deploy', '⚠️ Botão de deploy não encontrado');
            return 'NO_DEPLOY_BUTTON';

        } catch (error) {
            this.log('Error', `Erro ao tentar deploy: ${error.message}`);
            return 'ERROR';
        }
    }

    async monitorDeploy(page) {
        this.log('Monitor', 'Monitorando deploy até conclusão...');
        await this.updateSummary('Monitorando deploy', 'IN_PROGRESS');

        let attempts = 0;
        const maxAttempts = 30; // 15 minutos

        while (attempts < maxAttempts) {
            try {
                await page.waitForTimeout(30000); // 30s entre verificações
                attempts++;

                // Recarregar página
                await page.reload({ waitUntil: 'domcontentloaded' });
                await page.waitForTimeout(3000);

                // Verificar status atual
                const statusElements = await page.$$eval('*', elements =>
                    elements
                        .map(el => el.textContent?.trim())
                        .filter(text => text && (
                            text.includes('SUCCEED') ||
                            text.includes('FAILED') ||
                            text.includes('IN_PROGRESS') ||
                            text.includes('RUNNING')
                        ))
                );

                if (statusElements.length > 0) {
                    const status = statusElements[0];

                    if (status.includes('SUCCEED')) {
                        this.buildStatus = 'SUCCEED';
                        this.log('Monitor', '✅ Deploy concluído com sucesso!');

                        await this.captureDeployURL(page);
                        await this.updateSummary('Deploy concluído com sucesso!', 'SUCCEED');
                        return true;

                    } else if (status.includes('FAILED')) {
                        this.buildStatus = 'FAILED';
                        this.log('Monitor', '❌ Deploy falhou');
                        await this.updateSummary('Deploy falhou', 'FAILED');
                        return false;
                    }
                }

                this.log('Monitor', `Verificação ${attempts}/${maxAttempts} - Status: ${this.buildStatus}`);
                await this.updateSummary(`Monitorando (${attempts}/${maxAttempts})`, 'IN_PROGRESS');

                // Screenshot a cada 5 verificações
                if (attempts % 5 === 0) {
                    await page.screenshot({ path: `aws-monitor-final-${attempts}.png`, fullPage: true });
                    this.log('Monitor', `📸 Screenshot ${attempts} capturado`);
                }

            } catch (error) {
                this.log('Error', `Erro no monitoramento ${attempts}: ${error.message}`);
                attempts++;
            }
        }

        this.log('Monitor', '⏰ Timeout no monitoramento');
        await this.updateSummary('Timeout no monitoramento', 'TIMEOUT');
        return false;
    }

    async captureDeployURL(page) {
        this.log('URL', 'Capturando URL da aplicação...');

        try {
            // Procurar URLs na página
            const urls = await page.$$eval('a[href*="amplifyapp.com"], a[href*="cloudfront.net"]',
                links => links.map(link => link.href)
            );

            if (urls.length > 0) {
                this.deployUrl = urls[0];
                this.log('URL', `🌐 URL capturada: ${this.deployUrl}`);
            } else if (this.appId) {
                // Construir URL se tiver App ID
                this.deployUrl = `https://master.${this.appId}.amplifyapp.com`;
                this.log('URL', `🌐 URL construída: ${this.deployUrl}`);
            }

        } catch (error) {
            this.log('Error', `Erro ao capturar URL: ${error.message}`);
        }
    }

    async generateFinalReport() {
        const duration = Math.round((new Date() - this.startTime) / 1000);

        const report = `# 🔍 Relatório Final - Busca e Deploy AWS

## ⏰ Informações da Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}, ${new Date().toLocaleTimeString('pt-BR')}
- **Duração Total**: ${Math.floor(duration / 60)}m ${duration % 60}s
- **Status Final**: ${this.buildStatus}
- **Total de Ações**: ${this.actions.length}

## 🌐 Resultado Final
- **Status Build**: ${this.buildStatus}
- **App ID**: ${this.appId || 'Não encontrado'}
- **URL da Aplicação**: ${this.deployUrl || 'Não disponível'}
- **Deploy Executado**: ${this.buildStatus === 'SUCCEED' ? 'SIM' : 'Tentado'}

## 📸 Screenshots Finais
- \`aws-find-apps.png\` - Lista de aplicações
- \`aws-app-found.png\` - Aplicação encontrada
- \`aws-deploy-triggered.png\` - Deploy iniciado
- \`aws-monitor-final-*.png\` - Monitoramento

## 📋 Log Completo
${this.actions.map((a, i) => `${i + 1}. **${a.type}** (${a.time}): ${a.message}`).join('\n')}

## 🎯 Status Final
${this.buildStatus === 'SUCCEED' ?
  `✅ **DEPLOY FINALMENTE CONCLUÍDO!**\n\n### 🌐 Acesse sua aplicação: ${this.deployUrl}` :
  this.buildStatus === 'FAILED' ?
  '❌ **DEPLOY FALHOU - Verificar logs**' :
  this.buildStatus === 'IN_PROGRESS' ?
  '🔄 **DEPLOY EM ANDAMENTO - Continuar monitorando**' :
  '⚠️ **APLICAÇÃO ENCONTRADA - Deploy manual necessário**'}

---
*Busca e verificação final executada automaticamente*
`;

        await fs.writeFile('AWS_FIND_AND_DEPLOY_REPORT.md', report, 'utf8');
        this.log('Report', 'Relatório final salvo: AWS_FIND_AND_DEPLOY_REPORT.md');

        return report;
    }

    async run() {
        try {
            this.log('Setup', '🔍 Iniciando busca e deploy final...');

            // 1. Abrir AWS Console
            const { browser, page } = await this.openAWSConsole();

            // 2. Encontrar aplicação
            const appFound = await this.findAmplifyApp(page);

            if (!appFound) {
                this.log('Setup', '❌ Nenhuma aplicação encontrada');
                await this.generateFinalReport();
                return { success: false, reason: 'NO_APP_FOUND' };
            }

            // 3. Verificar status e iniciar deploy se necessário
            const deployStatus = await this.checkDeployStatus(page);

            // 4. Monitorar se deploy foi iniciado
            if (deployStatus === 'MONITORING') {
                await this.monitorDeploy(page);
            } else if (deployStatus === 'COMPLETED') {
                this.log('Setup', '✅ Deploy já estava completo!');
            }

            // 5. Gerar relatório
            await this.generateFinalReport();

            this.log('Setup', '✅ Busca e deploy concluídos!');
            this.log('Setup', `🎯 Status final: ${this.buildStatus}`);
            this.log('Setup', `🌐 URL: ${this.deployUrl || 'Verificar console'}`);

            return {
                success: this.buildStatus === 'SUCCEED',
                status: this.buildStatus,
                url: this.deployUrl,
                appId: this.appId,
                duration: Math.round((new Date() - this.startTime) / 1000)
            };

        } catch (error) {
            this.log('Error', `Erro geral: ${error.message}`);
            await this.updateSummary('Erro na busca', 'ERROR');
            throw error;
        }
    }
}

// Executar
if (require.main === module) {
    const finder = new AWSFindAndDeploy();
    finder.run()
        .then(result => {
            console.log('\n🎉 BUSCA E DEPLOY CONCLUÍDOS!');
            console.log(`🎯 Status: ${result.status}`);
            console.log(`🌐 URL: ${result.url || 'Verificar console'}`);
            console.log(`📱 App ID: ${result.appId || 'Não encontrado'}`);
            console.log(`⏱️ Duração: ${Math.floor(result.duration / 60)}m ${result.duration % 60}s`);
            console.log('\n📊 Relatório: AWS_FIND_AND_DEPLOY_REPORT.md');
        })
        .catch(error => {
            console.error('\n❌ ERRO NA BUSCA:', error.message);
            process.exit(1);
        });
}

module.exports = AWSFindAndDeploy;