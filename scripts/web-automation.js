#!/usr/bin/env node

/**
 * Script de automação web para configurações do DoctorQuest
 * Usa Playwright para automatizar setups em navegadores
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

class WebAutomation {
    constructor() {
        this.browser = null;
        this.page = null;
        this.results = [];
    }

    log(action, status, message) {
        const timestamp = new Date().toLocaleTimeString();
        const statusIcon = status === 'success' ? '✅' : status === 'error' ? '❌' : 'ℹ️';

        console.log(`${statusIcon} [${timestamp}] ${action}: ${message}`);

        this.results.push({
            action,
            status,
            message,
            timestamp
        });
    }

    async init() {
        this.log('Browser', 'info', 'Iniciando navegador...');
        this.browser = await chromium.launch({
            headless: false, // Mostrar navegador
            defaultViewport: { width: 1280, height: 720 }
        });
        this.page = await this.browser.newPage();
        this.log('Browser', 'success', 'Navegador iniciado');
    }

    async visitAWSConsole() {
        try {
            this.log('AWS', 'info', 'Acessando AWS Console...');
            await this.page.goto('https://console.aws.amazon.com/amplify/', {
                waitUntil: 'domcontentloaded'
            });

            // Aguardar carregamento
            await this.page.waitForTimeout(2000);

            // Capturar título da página
            const title = await this.page.title();
            this.log('AWS', 'success', `AWS Console carregado: ${title}`);

            // Verificar se está na página correta
            if (title.includes('Amplify') || title.includes('AWS')) {
                this.log('AWS', 'success', 'Console AWS Amplify acessível');

                // Capturar screenshot
                await this.page.screenshot({
                    path: 'aws-console-screenshot.png',
                    fullPage: false
                });
                this.log('AWS', 'success', 'Screenshot capturado: aws-console-screenshot.png');
            }

            return true;
        } catch (error) {
            this.log('AWS', 'error', `Erro ao acessar AWS Console: ${error.message}`);
            return false;
        }
    }

    async visitSentryIO() {
        try {
            this.log('Sentry', 'info', 'Acessando Sentry.io...');
            await this.page.goto('https://sentry.io/signup/', {
                waitUntil: 'domcontentloaded'
            });

            await this.page.waitForTimeout(2000);

            const title = await this.page.title();
            this.log('Sentry', 'success', `Sentry carregado: ${title}`);

            // Verificar formulário de signup
            const signupForm = await this.page.$('form, input[type="email"]');
            if (signupForm) {
                this.log('Sentry', 'success', 'Formulário de cadastro encontrado');

                // Capturar screenshot
                await this.page.screenshot({
                    path: 'sentry-signup-screenshot.png',
                    fullPage: false
                });
                this.log('Sentry', 'success', 'Screenshot capturado: sentry-signup-screenshot.png');
            }

            return true;
        } catch (error) {
            this.log('Sentry', 'error', `Erro ao acessar Sentry: ${error.message}`);
            return false;
        }
    }

    async visitGitHubSettings() {
        try {
            this.log('GitHub', 'info', 'Acessando GitHub Settings...');
            await this.page.goto('https://github.com/settings/tokens', {
                waitUntil: 'domcontentloaded'
            });

            await this.page.waitForTimeout(2000);

            const title = await this.page.title();
            this.log('GitHub', 'success', `GitHub carregado: ${title}`);

            // Verificar se precisa fazer login
            const loginForm = await this.page.$('input[name="login"]');
            if (loginForm) {
                this.log('GitHub', 'info', 'Login necessário - página de login detectada');
            } else {
                this.log('GitHub', 'success', 'Página de tokens acessível');
            }

            // Capturar screenshot
            await this.page.screenshot({
                path: 'github-settings-screenshot.png',
                fullPage: false
            });
            this.log('GitHub', 'success', 'Screenshot capturado: github-settings-screenshot.png');

            return true;
        } catch (error) {
            this.log('GitHub', 'error', `Erro ao acessar GitHub: ${error.message}`);
            return false;
        }
    }

    async testLocalApplication() {
        try {
            this.log('Local App', 'info', 'Testando aplicação local...');

            // Tentar acessar a aplicação local
            await this.page.goto('http://localhost:3000', {
                waitUntil: 'domcontentloaded',
                timeout: 5000
            });

            const title = await this.page.title();
            this.log('Local App', 'success', `Aplicação local carregada: ${title}`);

            // Testar página do Sentry se existir
            try {
                await this.page.goto('http://localhost:3000/test-sentry', {
                    waitUntil: 'domcontentloaded',
                    timeout: 3000
                });

                const sentryPageTitle = await this.page.title();
                this.log('Local App', 'success', `Página de teste Sentry: ${sentryPageTitle}`);

                // Capturar screenshot da página de teste
                await this.page.screenshot({
                    path: 'local-sentry-test-screenshot.png',
                    fullPage: true
                });
                this.log('Local App', 'success', 'Screenshot teste Sentry: local-sentry-test-screenshot.png');

            } catch (sentryError) {
                this.log('Local App', 'info', 'Página de teste Sentry não acessível (aplicação pode não estar rodando)');
            }

            return true;
        } catch (error) {
            this.log('Local App', 'info', 'Aplicação local não está rodando (normal se não executou npm run dev)');
            return false;
        }
    }

    async generateAutomationReport() {
        const reportPath = path.join(process.cwd(), 'WEB_AUTOMATION_REPORT.md');

        const report = `# 🤖 Relatório de Automação Web - DoctorQuest

## ⏰ Informações da Automação
- **Data**: ${new Date().toLocaleString('pt-BR')}
- **Navegador**: Chromium (Playwright)
- **Total de Ações**: ${this.results.length}

## 📋 Ações Executadas

${this.results.map((result, index) => {
    const icon = result.status === 'success' ? '✅' : result.status === 'error' ? '❌' : 'ℹ️';
    return `${index + 1}. ${icon} **${result.action}**: ${result.message} (${result.timestamp})`;
}).join('\n')}

## 📸 Screenshots Capturados
- \`aws-console-screenshot.png\` - AWS Amplify Console
- \`sentry-signup-screenshot.png\` - Página de cadastro Sentry
- \`github-settings-screenshot.png\` - GitHub Settings
- \`local-sentry-test-screenshot.png\` - Página de teste Sentry local (se disponível)

## 🎯 Resumo
- **Sucesso**: ${this.results.filter(r => r.status === 'success').length} ações
- **Informações**: ${this.results.filter(r => r.status === 'info').length} ações
- **Erros**: ${this.results.filter(r => r.status === 'error').length} ações

## 📝 Próximos Passos Manuais
1. Acesse AWS Console e configure o Amplify app
2. Complete cadastro no Sentry.io e obtenha DSN real
3. Configure GitHub Personal Access Token
4. Execute \`npm run dev\` para testar aplicação local

---
*Relatório gerado automaticamente pelo script de automação web*
`;

        fs.writeFileSync(reportPath, report);
        this.log('Report', 'success', `Relatório de automação salvo: ${reportPath}`);
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
            this.log('Browser', 'success', 'Navegador fechado');
        }
    }

    async run() {
        console.log('🤖 Automação Web - DoctorQuest Deploy Setup');
        console.log('=' .repeat(60));
        console.log('Automatizando configurações web usando Playwright');
        console.log('=' .repeat(60));
        console.log('');

        try {
            // 1. Inicializar navegador
            await this.init();

            // 2. Visitar AWS Console
            await this.visitAWSConsole();
            await this.page.waitForTimeout(2000);

            // 3. Visitar Sentry
            await this.visitSentryIO();
            await this.page.waitForTimeout(2000);

            // 4. Visitar GitHub Settings
            await this.visitGitHubSettings();
            await this.page.waitForTimeout(2000);

            // 5. Testar aplicação local
            await this.testLocalApplication();

            // 6. Gerar relatório
            await this.generateAutomationReport();

            console.log('\n' + '=' .repeat(60));
            console.log('🎉 Automação Web Concluída!');
            console.log('=' .repeat(60));
            console.log('📊 Screenshots capturados para referência');
            console.log('📋 Relatório: WEB_AUTOMATION_REPORT.md');
            console.log('🌐 Navegador permanecerá aberto por 10 segundos...');

            // Manter navegador aberto por alguns segundos
            await this.page.waitForTimeout(10000);

        } catch (error) {
            this.log('Error', 'error', error.message);
            console.log('\n❌ Automação falhou:', error.message);
        } finally {
            await this.close();
        }
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const automation = new WebAutomation();
    automation.run().catch(console.error);
}

module.exports = { WebAutomation };