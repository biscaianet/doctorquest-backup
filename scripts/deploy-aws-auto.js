#!/usr/bin/env node

/**
 * Script de deploy automatizado AWS Amplify para DoctorQuest
 * Requer: @aws-sdk/client-amplify @aws-sdk/client-sts dotenv
 */

const { AmplifyClient, CreateAppCommand, ListAppsCommand, CreateBranchCommand, StartJobCommand, GetJobCommand, GetAppCommand, CreateWebhookCommand } = require('@aws-sdk/client-amplify');
const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

// Configurações
const AWS_REGION = 'us-east-1';
const ACCOUNT_ID = '506720245216';
const APP_NAME = 'doctorquest-platform';
const GITHUB_REPO = 'https://github.com/biscaianet/doctorquest-sb-cl';
const BRANCH = 'master';

class AmplifyDeploy {
    constructor() {
        // Configurar credenciais AWS (precisa ser configurado externamente)
        this.amplifyClient = new AmplifyClient({
            region: AWS_REGION,
            // Credenciais serão lidas das variáveis de ambiente ou AWS config
        });
        this.stsClient = new STSClient({ region: AWS_REGION });
        this.appId = null;
    }

    async verifyCredentials() {
        console.log('🔐 Verificando credenciais AWS...');
        try {
            const command = new GetCallerIdentityCommand({});
            const response = await this.stsClient.send(command);

            console.log(`✅ Conectado com conta: ${response.Account}`);
            if (response.Account !== ACCOUNT_ID) {
                console.log(`⚠️  Usando conta ${response.Account} (esperado: ${ACCOUNT_ID})`);
            }
            return true;
        } catch (error) {
            console.error('❌ Erro ao verificar credenciais:', error.message);
            console.log('Configure suas credenciais AWS:');
            console.log('  - Variáveis de ambiente: AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY');
            console.log('  - Ou configure ~/.aws/credentials');
            return false;
        }
    }

    async getExistingApp() {
        try {
            const command = new ListAppsCommand({});
            const response = await this.amplifyClient.send(command);

            for (const app of response.apps || []) {
                if (app.name === APP_NAME) {
                    return app.appId;
                }
            }
        } catch (error) {
            console.log('⚠️  Erro ao verificar apps existentes:', error.message);
        }
        return null;
    }

    getBuildSpec() {
        return `version: 1
backend:
  phases:
    build:
      commands:
        - npm ci --cache .npm --prefer-offline
frontend:
  phases:
    preBuild:
      commands:
        - npm ci --cache .npm --prefer-offline
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - '.next/cache/**/*'
      - '.npm/**/*'
      - 'node_modules/**/*'`;
    }

    getEnvironmentVariables() {
        const envVars = {};
        const envFile = path.join(process.cwd(), '.env.local');

        if (fs.existsSync(envFile)) {
            console.log('📋 Carregando variáveis de .env.local...');
            const envContent = fs.readFileSync(envFile, 'utf8');

            envContent.split('\n').forEach(line => {
                line = line.trim();
                if (line && !line.startsWith('#')) {
                    const [key, ...valueParts] = line.split('=');
                    if (key && valueParts.length > 0) {
                        let value = valueParts.join('=').trim();
                        value = value.replace(/^["']|["']$/g, ''); // Remove quotes

                        // Filtrar valores placeholder
                        if (!value.startsWith('your_') && !value.startsWith('<') && value.length > 0) {
                            envVars[key.trim()] = value;
                        }
                    }
                }
            });
        }

        // Adicionar variáveis de produção
        envVars['NODE_ENV'] = 'production';

        console.log(`  ✅ ${Object.keys(envVars).length} variáveis carregadas`);
        return envVars;
    }

    async createAmplifyApp() {
        console.log(`🚀 Criando app Amplify: ${APP_NAME}`);

        try {
            // Verificar se app já existe
            const existingAppId = await this.getExistingApp();
            if (existingAppId) {
                this.appId = existingAppId;
                console.log(`ℹ️  App já existe com ID: ${this.appId}`);
                return this.appId;
            }

            // Configuração do app
            const command = new CreateAppCommand({
                name: APP_NAME,
                description: 'DoctorQuest - Plataforma Educacional Médica',
                repository: GITHUB_REPO,
                platform: 'WEB_COMPUTE',
                buildSpec: this.getBuildSpec(),
                customRules: [
                    {
                        source: '/<*>',
                        target: '/index.html',
                        status: '404-200'
                    },
                    {
                        source: '</^[^.]+$|\\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|ttf|map|json)$)([^.]+$)/>',
                        target: '/index.html',
                        status: '200'
                    }
                ],
                environmentVariables: this.getEnvironmentVariables(),
                enableBranchAutoBuild: true,
                enableBranchAutoDeletion: false,
                enableBasicAuth: false
            });

            const response = await this.amplifyClient.send(command);
            this.appId = response.app.appId;

            console.log(`✅ App criado com ID: ${this.appId}`);
            console.log(`📍 URL padrão: https://${BRANCH}.${this.appId}.amplifyapp.com`);

            return this.appId;

        } catch (error) {
            console.error(`❌ Erro ao criar app: ${error.message}`);
            throw error;
        }
    }

    async createBranch(branchName = BRANCH) {
        if (!this.appId) {
            throw new Error('App ID não definido. Execute createAmplifyApp primeiro.');
        }

        console.log(`🌿 Criando branch: ${branchName}`);

        try {
            const command = new CreateBranchCommand({
                appId: this.appId,
                branchName: branchName,
                enableAutoBuild: true,
                enableNotification: true,
                enablePerformanceMode: true,
                stage: 'PRODUCTION',
                environmentVariables: this.getEnvironmentVariables()
            });

            await this.amplifyClient.send(command);
            console.log(`✅ Branch '${branchName}' criado`);

        } catch (error) {
            if (error.message.includes('already exists')) {
                console.log(`ℹ️  Branch '${branchName}' já existe`);
            } else {
                console.error(`❌ Erro ao criar branch: ${error.message}`);
                throw error;
            }
        }
    }

    async triggerDeployment() {
        if (!this.appId) {
            throw new Error('App ID não definido');
        }

        console.log(`🚀 Iniciando deployment para branch '${BRANCH}'...`);

        try {
            const command = new StartJobCommand({
                appId: this.appId,
                branchName: BRANCH,
                jobType: 'RELEASE'
            });

            const response = await this.amplifyClient.send(command);
            const jobId = response.jobSummary.jobId;

            console.log(`✅ Deployment iniciado - Job ID: ${jobId}`);

            // Monitorar status
            return await this.monitorJob(jobId);

        } catch (error) {
            console.error(`❌ Erro ao iniciar deployment: ${error.message}`);
            throw error;
        }
    }

    async monitorJob(jobId, timeout = 1200000) { // 20 minutos
        console.log('📊 Monitorando deployment...');

        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            try {
                const command = new GetJobCommand({
                    appId: this.appId,
                    branchName: BRANCH,
                    jobId: jobId
                });

                const response = await this.amplifyClient.send(command);
                const status = response.job.summary.status;

                console.log(`  Status: ${status}`);

                if (status === 'SUCCEED') {
                    console.log('✅ Deployment concluído com sucesso!');
                    await this.printAppUrls();
                    return true;
                } else if (['FAILED', 'CANCELLED'].includes(status)) {
                    console.log(`❌ Deployment falhou: ${status}`);
                    return false;
                }

                // Aguardar 30 segundos antes da próxima verificação
                await new Promise(resolve => setTimeout(resolve, 30000));

            } catch (error) {
                console.error(`⚠️  Erro ao verificar status: ${error.message}`);
                await new Promise(resolve => setTimeout(resolve, 30000));
            }
        }

        console.log('⏱️  Timeout atingido');
        return false;
    }

    async printAppUrls() {
        if (!this.appId) return;

        try {
            const command = new GetAppCommand({ appId: this.appId });
            const response = await this.amplifyClient.send(command);
            const app = response.app;

            console.log('\n🌐 URLs do Aplicativo:');
            console.log(`  App URL: https://${BRANCH}.${app.defaultDomain}`);

            if (app.customDomains && app.customDomains.length > 0) {
                app.customDomains.forEach(domain => {
                    console.log(`  Domínio customizado: https://${domain}`);
                });
            }

            console.log(`\n📊 Console AWS Amplify:`);
            console.log(`  https://console.aws.amazon.com/amplify/home?region=${AWS_REGION}#/${this.appId}`);

        } catch (error) {
            console.error(`⚠️  Erro ao obter URLs: ${error.message}`);
        }
    }

    async setupWebhook() {
        if (!this.appId) {
            throw new Error('App ID não definido');
        }

        console.log('🔗 Configurando webhook...');

        try {
            const command = new CreateWebhookCommand({
                appId: this.appId,
                branchName: BRANCH,
                description: `Webhook for ${BRANCH} branch`
            });

            const response = await this.amplifyClient.send(command);
            const webhookUrl = response.webhook.webhookUrl;

            console.log(`✅ Webhook criado: ${webhookUrl}`);
            console.log(`  ℹ️  Adicione este webhook no GitHub em Settings > Webhooks`);

            return webhookUrl;

        } catch (error) {
            console.error(`❌ Erro ao criar webhook: ${error.message}`);
            throw error;
        }
    }
}

async function main() {
    console.log('=' .repeat(60));
    console.log('🚀 DoctorQuest - Deploy Automatizado AWS Amplify');
    console.log(`📍 Account ID: ${ACCOUNT_ID}`);
    console.log(`📍 Region: ${AWS_REGION}`);
    console.log('=' .repeat(60));
    console.log('');

    const deploy = new AmplifyDeploy();

    try {
        // 1. Verificar credenciais
        const credentialsOk = await deploy.verifyCredentials();
        if (!credentialsOk) {
            process.exit(1);
        }

        // 2. Criar app
        await deploy.createAmplifyApp();

        // 3. Criar branch
        await deploy.createBranch();

        // 4. Configurar webhook
        try {
            await deploy.setupWebhook();
        } catch (error) {
            console.log('⚠️  Webhook não pôde ser configurado automaticamente');
        }

        // 5. Iniciar deployment
        console.log('\n🚀 Iniciando deploy...');
        const success = await deploy.triggerDeployment();

        console.log('\n' + '=' .repeat(60));
        if (success) {
            console.log('🎉 Deploy concluído com sucesso!');
        } else {
            console.log('❌ Deploy falhou. Verifique logs no console AWS.');
        }
        console.log('=' .repeat(60));

        // Próximos passos
        console.log('\n📋 Próximos passos:');
        console.log('1. Configure secrets no GitHub (GITHUB_SECRETS_TEMPLATE.md)');
        console.log('2. Teste a aplicação no URL fornecido');
        console.log('3. Configure domínio personalizado se necessário');
        console.log(`4. Console: https://console.aws.amazon.com/amplify/home?region=${AWS_REGION}`);

    } catch (error) {
        console.error(`\n❌ Erro durante deploy: ${error.message}`);
        if (error.stack) {
            console.error('Stack trace:', error.stack);
        }
        process.exit(1);
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    main().catch(console.error);
}

module.exports = { AmplifyDeploy };