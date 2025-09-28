#!/usr/bin/env node

/**
 * Script para verificar status do deploy AWS e extrair informações
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

class AWSStatusChecker {
    constructor() {
        this.browser = null;
        this.page = null;
        this.appInfo = {};
    }

    log(action, status, message) {
        const timestamp = new Date().toLocaleTimeString();
        const statusIcon = status === 'success' ? '✅' : status === 'error' ? '❌' : status === 'warning' ? '⚠️' : 'ℹ️';

        console.log(`${statusIcon} [${timestamp}] ${action}: ${message}`);
    }

    async init() {
        this.log('Browser', 'info', 'Iniciando verificação do status AWS...');
        this.browser = await chromium.launch({
            headless: false,
            defaultViewport: { width: 1920, height: 1080 }
        });
        this.page = await this.browser.newPage();
        this.page.setDefaultTimeout(15000);
    }

    async checkAmplifyApps() {
        try {
            this.log('Check', 'info', 'Verificando apps Amplify existentes...');

            await this.page.goto('https://console.aws.amazon.com/amplify/home', {
                waitUntil: 'domcontentloaded'
            });

            await this.page.waitForTimeout(5000);

            // Verificar se há apps na lista
            const appCards = await this.page.$$('[data-testid*="app-card"], .amplify-app-card, [class*="app-summary"]').catch(() => []);

            if (appCards.length === 0) {
                this.log('Check', 'info', 'Procurando apps em outras estruturas...');

                // Procurar por links que contenham amplifyapp.com
                const appLinks = await this.page.$$('a[href*="amplifyapp.com"]').catch(() => []);

                if (appLinks.length > 0) {
                    for (const link of appLinks) {
                        const href = await link.getAttribute('href');
                        const text = await link.textContent();
                        this.log('Check', 'success', `App encontrado: ${text} - ${href}`);

                        if (href.includes('doctorquest') || href.includes('master')) {
                            this.appInfo.url = href;
                            this.log('Check', 'success', `URL do DoctorQuest encontrada: ${href}`);
                        }
                    }
                }

                // Procurar por texto que contenha app IDs
                const pageText = await this.page.textContent('body');
                const appIdMatch = pageText.match(/([a-z0-9]{12,14})/g);

                if (appIdMatch) {
                    this.appInfo.possibleAppIds = appIdMatch.slice(0, 3); // Primeiros 3 matches
                    this.log('Check', 'info', `Possíveis App IDs encontrados: ${appIdMatch.slice(0, 3).join(', ')}`);
                }
            } else {
                this.log('Check', 'success', `${appCards.length} app(s) encontrado(s)`);

                // Extrair informações dos apps
                for (let i = 0; i < appCards.length; i++) {
                    try {
                        const card = appCards[i];
                        const cardText = await card.textContent();

                        if (cardText.includes('doctorquest') || cardText.includes('platform')) {
                            this.log('Check', 'success', 'App DoctorQuest encontrado!');

                            // Tentar clicar no app para obter mais detalhes
                            await card.click();
                            await this.page.waitForTimeout(3000);

                            // Extrair URL da página de detalhes
                            const currentUrl = this.page.url();
                            const appIdMatch = currentUrl.match(/\/([a-z0-9]+)(?:\/|\?|$)/);

                            if (appIdMatch) {
                                this.appInfo.appId = appIdMatch[1];
                                this.log('Check', 'success', `App ID: ${this.appInfo.appId}`);
                            }

                            // Procurar URL do app
                            const urlElement = await this.page.$('[href*=".amplifyapp.com"]').catch(() => null);
                            if (urlElement) {
                                this.appInfo.url = await urlElement.getAttribute('href');
                                this.log('Check', 'success', `URL: ${this.appInfo.url}`);
                            }

                            // Verificar status do último deploy
                            const statusElements = await this.page.$$('text="SUCCEED", text="FAILED", text="IN_PROGRESS", text="CANCELLED"').catch(() => []);

                            for (const statusEl of statusElements) {
                                const status = await statusEl.textContent();
                                this.appInfo.deployStatus = status;
                                this.log('Check', status === 'SUCCEED' ? 'success' : 'warning', `Status do deploy: ${status}`);
                                break;
                            }

                            break;
                        }
                    } catch (e) {
                        this.log('Check', 'warning', `Erro ao processar app ${i + 1}: ${e.message}`);
                    }
                }
            }

            // Capturar screenshot atual
            await this.page.screenshot({
                path: 'aws-status-check.png',
                fullPage: true
            });

            return true;

        } catch (error) {
            this.log('Check', 'error', `Erro ao verificar apps: ${error.message}`);
            return false;
        }
    }

    async updateSummaryWithResults() {
        try {
            const summaryPath = path.join(process.cwd(), 'summary.md');
            let content = fs.readFileSync(summaryPath, 'utf8');

            const statusUpdate = `
## 🔍 STATUS ATUAL DO DEPLOY AWS (${new Date().toLocaleTimeString('pt-BR')})

### ✅ Verificação Automática Concluída:
- **App ID**: ${this.appInfo.appId || 'Detectando...'}
- **URL Real**: ${this.appInfo.url || 'https://master.[app-id].amplifyapp.com'}
- **Status Deploy**: ${this.appInfo.deployStatus || 'Verificando...'}
- **Timestamp**: ${new Date().toLocaleString('pt-BR')}

### 📊 Informações Extraídas:
- **Console AWS**: Acessado automaticamente
- **Apps Detectados**: ${this.appInfo.appId ? 'DoctorQuest encontrado' : 'Verificando...'}
- **Screenshot**: aws-status-check.png capturado
${this.appInfo.possibleAppIds ? `- **App IDs Possíveis**: ${this.appInfo.possibleAppIds.join(', ')}` : ''}

### 🎯 Próximos Passos:
${this.appInfo.deployStatus === 'SUCCEED' ?
'- ✅ Deploy concluído! Testar aplicação na URL' :
this.appInfo.deployStatus === 'IN_PROGRESS' ?
'- 🔄 Deploy em andamento, aguardar conclusão' :
'- 🔍 Verificar status no console AWS'}

`;

            // Remover status anterior e adicionar novo
            content = content.replace(/#### 🔄 Deploy Real em Andamento[\s\S]*?(?=\n## |\n### |$)/, statusUpdate);

            fs.writeFileSync(summaryPath, content);
            this.log('Summary', 'success', 'Summary atualizado com status atual');

        } catch (error) {
            this.log('Summary', 'error', `Erro ao atualizar summary: ${error.message}`);
        }
    }

    async generateStatusReport() {
        const reportPath = path.join(process.cwd(), 'AWS_STATUS_REPORT.md');

        const report = `# 📊 Relatório de Status AWS - DoctorQuest

## ⏰ Informações da Verificação
- **Data**: ${new Date().toLocaleString('pt-BR')}
- **Tipo**: Verificação automática de status

## 🔍 Resultados da Verificação

### App Information:
- **App ID**: ${this.appInfo.appId || 'Não detectado automaticamente'}
- **URL**: ${this.appInfo.url || 'Não encontrada'}
- **Status**: ${this.appInfo.deployStatus || 'Não determinado'}

### Detalhes Técnicos:
${this.appInfo.possibleAppIds ? `- **App IDs Candidatos**: ${this.appInfo.possibleAppIds.join(', ')}` : '- **App IDs**: Nenhum detectado'}

## 📸 Screenshots Disponíveis
- \`aws-status-check.png\` - Status atual do console
- \`aws-console-current.png\` - Estado inicial do console
- \`aws-build-settings.png\` - Configurações aplicadas
- \`aws-deploy-final.png\` - Estado final do deploy

## 🎯 Análise
${this.appInfo.appId ?
'✅ App DoctorQuest identificado com sucesso no AWS Amplify' :
'⚠️ App não identificado automaticamente - verificação manual necessária'}

${this.appInfo.deployStatus === 'SUCCEED' ?
'✅ Deploy concluído com sucesso' :
this.appInfo.deployStatus === 'IN_PROGRESS' ?
'🔄 Deploy ainda em andamento' :
'❓ Status do deploy não determinado'}

## 🔗 Links Úteis
- **Console AWS**: https://console.aws.amazon.com/amplify/
- **Repository**: https://github.com/biscaianet/doctorquest-sb-cl
${this.appInfo.url ? `- **App URL**: ${this.appInfo.url}` : ''}

---
*Relatório gerado automaticamente pela verificação de status*
`;

        fs.writeFileSync(reportPath, report);
        this.log('Report', 'success', `Relatório de status salvo: ${reportPath}`);
    }

    async close() {
        if (this.browser) {
            await this.page.waitForTimeout(5000);
            await this.browser.close();
            this.log('Browser', 'success', 'Verificação concluída');
        }
    }

    async run() {
        console.log('🔍 Verificação de Status AWS - DoctorQuest');
        console.log('=' .repeat(50));
        console.log('Verificando status atual do deploy');
        console.log('=' .repeat(50));
        console.log('');

        try {
            // 1. Inicializar
            await this.init();

            // 2. Verificar apps Amplify
            await this.checkAmplifyApps();

            // 3. Atualizar summary
            await this.updateSummaryWithResults();

            // 4. Gerar relatório
            await this.generateStatusReport();

            console.log('\n' + '=' .repeat(50));
            console.log('✅ Verificação de Status Concluída!');
            console.log('=' .repeat(50));

            if (this.appInfo.appId) {
                console.log(`📱 App ID: ${this.appInfo.appId}`);
            }
            if (this.appInfo.url) {
                console.log(`🌐 URL: ${this.appInfo.url}`);
            }
            if (this.appInfo.deployStatus) {
                console.log(`📊 Status: ${this.appInfo.deployStatus}`);
            }

            console.log('📋 Relatório: AWS_STATUS_REPORT.md');
            console.log('📸 Screenshot: aws-status-check.png');

        } catch (error) {
            this.log('Error', 'error', error.message);
            console.log('\n❌ Verificação falhou:', error.message);
        } finally {
            await this.close();
        }
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const checker = new AWSStatusChecker();
    checker.run().catch(console.error);
}

module.exports = { AWSStatusChecker };