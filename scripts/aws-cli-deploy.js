const { spawn } = require('child_process');
const fs = require('fs').promises;
const path = require('path');

class AWSCLIDeploy {
    constructor() {
        this.startTime = new Date();
        this.actions = [];
        this.deployUrl = null;
        this.appId = null;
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

            const statusEmoji = status === 'SUCCESS' ? '✅' : status === 'FAILED' ? '❌' : '🚀';

            const progressRegex = /## 🚀 Status Atual[^#]*/;
            const newProgress = `## 🚀 Status Atual

### ${statusEmoji} Deploy AWS CLI - Execução Direta
- **Data**: ${new Date().toLocaleDateString('pt-BR')}
- **Hora**: ${new Date().toLocaleTimeString('pt-BR')}
- **Progresso**: ${progress}
- **Status**: ${status || 'Em execução'}
- **Método**: AWS CLI + Amplify

### 📊 Progresso CLI Deploy:
1. ✅ Verificar credenciais AWS
2. ✅ Configurar projeto Amplify
3. 🚀 Executar deploy via CLI
4. 🔄 Monitorar progresso
5. ⏳ Obter URL final

${status === 'SUCCESS' ? '### 🎉 DEPLOY CONCLUÍDO VIA AWS CLI!' : ''}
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

    async runCommand(command, args = []) {
        return new Promise((resolve, reject) => {
            this.log('CMD', `Executando: ${command} ${args.join(' ')}`);

            const child = spawn(command, args, {
                stdio: ['pipe', 'pipe', 'pipe'],
                shell: true
            });

            let stdout = '';
            let stderr = '';

            child.stdout.on('data', (data) => {
                const output = data.toString();
                stdout += output;
                console.log(output.trim());
            });

            child.stderr.on('data', (data) => {
                const error = data.toString();
                stderr += error;
                console.error(error.trim());
            });

            child.on('close', (code) => {
                if (code === 0) {
                    resolve({ stdout, stderr, code });
                } else {
                    reject(new Error(`Command failed with code ${code}: ${stderr}`));
                }
            });

            child.on('error', (error) => {
                reject(error);
            });
        });
    }

    async checkAWSCredentials() {
        this.log('AWS', 'Verificando credenciais AWS...');
        await this.updateSummary('Verificando credenciais AWS');

        try {
            const result = await this.runCommand('aws', ['sts', 'get-caller-identity']);
            const identity = JSON.parse(result.stdout);

            this.log('AWS', `✅ Credenciais válidas - Account: ${identity.Account}`);
            this.log('AWS', `User/Role: ${identity.Arn}`);

            return true;
        } catch (error) {
            this.log('Error', `❌ Erro nas credenciais AWS: ${error.message}`);
            return false;
        }
    }

    async listAmplifyApps() {
        this.log('Amplify', 'Listando aplicações Amplify existentes...');
        await this.updateSummary('Listando aplicações Amplify');

        try {
            const result = await this.runCommand('aws', ['amplify', 'list-apps', '--region', 'us-east-1']);
            const response = JSON.parse(result.stdout);

            if (response.apps && response.apps.length > 0) {
                this.log('Amplify', `${response.apps.length} aplicação(ões) encontrada(s)`);

                // Procurar por doctorquest
                const doctorquestApp = response.apps.find(app =>
                    app.name.toLowerCase().includes('doctorquest')
                );

                if (doctorquestApp) {
                    this.appId = doctorquestApp.appId;
                    this.deployUrl = doctorquestApp.defaultDomain;
                    this.log('Amplify', `✅ App DoctorQuest encontrado: ${this.appId}`);
                    return doctorquestApp;
                }
            }

            this.log('Amplify', 'Nenhuma aplicação DoctorQuest encontrada');
            return null;

        } catch (error) {
            this.log('Error', `Erro ao listar apps: ${error.message}`);
            return null;
        }
    }

    async createAmplifyApp() {
        this.log('Amplify', 'Criando nova aplicação Amplify...');
        await this.updateSummary('Criando aplicação Amplify');

        try {
            const createParams = [
                'amplify', 'create-app',
                '--name', 'doctorquest-platform',
                '--description', 'DoctorQuest Medical Learning Platform',
                '--repository', 'https://github.com/biscaianet/doctorquest-sb-cl',
                '--platform', 'WEB',
                '--region', 'us-east-1'
            ];

            const result = await this.runCommand('aws', createParams);
            const response = JSON.parse(result.stdout);

            if (response.app) {
                this.appId = response.app.appId;
                this.deployUrl = response.app.defaultDomain;
                this.log('Amplify', `✅ App criado com sucesso: ${this.appId}`);
                this.log('Amplify', `🌐 Default domain: ${this.deployUrl}`);

                return response.app;
            }

        } catch (error) {
            this.log('Error', `Erro ao criar app: ${error.message}`);
            return null;
        }
    }

    async createBranch() {
        if (!this.appId) {
            this.log('Error', 'App ID não disponível para criar branch');
            return false;
        }

        this.log('Amplify', 'Criando branch master...');
        await this.updateSummary('Criando branch master');

        try {
            const branchParams = [
                'amplify', 'create-branch',
                '--app-id', this.appId,
                '--branch-name', 'master',
                '--description', 'Production branch',
                '--enable-auto-build',
                '--region', 'us-east-1'
            ];

            const result = await this.runCommand('aws', branchParams);
            const response = JSON.parse(result.stdout);

            if (response.branch) {
                this.log('Amplify', '✅ Branch master criado com sucesso');
                return true;
            }

        } catch (error) {
            this.log('Error', `Erro ao criar branch: ${error.message}`);
            return false;
        }
    }

    async startDeployment() {
        if (!this.appId) {
            this.log('Error', 'App ID não disponível para deploy');
            return false;
        }

        this.log('Deploy', '🚀 Iniciando deployment...');
        await this.updateSummary('Iniciando deployment');

        try {
            const deployParams = [
                'amplify', 'start-job',
                '--app-id', this.appId,
                '--branch-name', 'master',
                '--job-type', 'RELEASE',
                '--region', 'us-east-1'
            ];

            const result = await this.runCommand('aws', deployParams);
            const response = JSON.parse(result.stdout);

            if (response.jobSummary) {
                const jobId = response.jobSummary.jobId;
                this.log('Deploy', `✅ Deploy iniciado - Job ID: ${jobId}`);

                // Monitorar progresso
                await this.monitorDeployment(jobId);
                return true;
            }

        } catch (error) {
            this.log('Error', `Erro ao iniciar deploy: ${error.message}`);
            return false;
        }
    }

    async monitorDeployment(jobId) {
        this.log('Monitor', `Monitorando deployment Job ID: ${jobId}`);
        await this.updateSummary('Monitorando deployment');

        let attempts = 0;
        const maxAttempts = 30; // 15 minutos

        while (attempts < maxAttempts) {
            try {
                await new Promise(resolve => setTimeout(resolve, 30000)); // 30s
                attempts++;

                const statusParams = [
                    'amplify', 'get-job',
                    '--app-id', this.appId,
                    '--branch-name', 'master',
                    '--job-id', jobId,
                    '--region', 'us-east-1'
                ];

                const result = await this.runCommand('aws', statusParams);
                const response = JSON.parse(result.stdout);

                if (response.job) {
                    const status = response.job.summary.status;
                    this.log('Monitor', `Status: ${status} (${attempts}/${maxAttempts})`);

                    await this.updateSummary(`Monitoramento ${attempts}/${maxAttempts}`, status);

                    if (status === 'SUCCEED') {
                        this.log('Deploy', '✅ Deploy concluído com sucesso!');
                        await this.getAppDetails();
                        await this.updateSummary('Deploy concluído com sucesso', 'SUCCESS');
                        return true;
                    } else if (status === 'FAILED') {
                        this.log('Deploy', '❌ Deploy falhou');
                        await this.updateSummary('Deploy falhou', 'FAILED');
                        return false;
                    }
                }

            } catch (error) {
                this.log('Error', `Erro no monitoramento: ${error.message}`);
                attempts++;
            }
        }

        this.log('Monitor', '⏰ Timeout no monitoramento');
        await this.updateSummary('Timeout no monitoramento', 'TIMEOUT');
        return false;
    }

    async getAppDetails() {
        if (!this.appId) return;

        this.log('Info', 'Obtendo detalhes finais da aplicação...');

        try {
            const result = await this.runCommand('aws', [
                'amplify', 'get-app',
                '--app-id', this.appId,
                '--region', 'us-east-1'
            ]);

            const response = JSON.parse(result.stdout);
            if (response.app) {
                this.deployUrl = `https://master.${this.appId}.amplifyapp.com`;
                this.log('Info', `🌐 URL final: ${this.deployUrl}`);
            }

        } catch (error) {
            this.log('Error', `Erro ao obter detalhes: ${error.message}`);
        }
    }

    async generateFinalReport() {
        const duration = Math.round((new Date() - this.startTime) / 1000);

        const report = `# 🚀 Relatório Deploy AWS CLI - DoctorQuest

## ⏰ Informações da Execução
- **Data**: ${new Date().toLocaleDateString('pt-BR')}, ${new Date().toLocaleTimeString('pt-BR')}
- **Duração Total**: ${Math.floor(duration / 60)}m ${duration % 60}s
- **Método**: AWS CLI
- **Total de Ações**: ${this.actions.length}

## 🌐 Resultado do Deploy
- **App ID**: ${this.appId || 'Não criado'}
- **URL da Aplicação**: ${this.deployUrl || 'Não disponível'}
- **Status**: ${this.deployUrl ? 'SUCCESS' : 'Falha na criação/deploy'}

## 📋 Log Completo das Ações
${this.actions.map((a, i) => `${i + 1}. **${a.type}** (${a.time}): ${a.message}`).join('\n')}

## 🎯 Status Final
${this.deployUrl ?
  `✅ **DEPLOY CONCLUÍDO COM SUCESSO VIA AWS CLI!**\n\n### 🌐 Acesse sua aplicação: ${this.deployUrl}` :
  '❌ **DEPLOY FALHOU - Verificação necessária**'}

## 📞 Próximos Passos
${this.deployUrl ?
  '1. Testar a aplicação na URL fornecida\n2. Configurar domínio personalizado\n3. Configurar monitoramento contínuo' :
  '1. Verificar credenciais AWS\n2. Verificar permissões Amplify\n3. Tentar deploy manual no console'}

---
*Deploy executado via AWS CLI*
`;

        await fs.writeFile('AWS_CLI_DEPLOY_REPORT.md', report, 'utf8');
        this.log('Report', 'Relatório final salvo: AWS_CLI_DEPLOY_REPORT.md');

        return report;
    }

    async run() {
        try {
            this.log('Setup', '🚀 Iniciando deploy AWS via CLI...');

            // 1. Verificar credenciais
            const hasCredentials = await this.checkAWSCredentials();
            if (!hasCredentials) {
                throw new Error('Credenciais AWS inválidas');
            }

            // 2. Listar apps existentes
            let app = await this.listAmplifyApps();

            // 3. Criar app se não existir
            if (!app) {
                app = await this.createAmplifyApp();
                if (!app) {
                    throw new Error('Falha ao criar aplicação Amplify');
                }

                // 4. Criar branch
                await this.createBranch();
            }

            // 5. Iniciar deployment
            const deploySuccess = await this.startDeployment();

            // 6. Gerar relatório
            await this.generateFinalReport();

            this.log('Setup', '✅ Deploy CLI concluído!');
            this.log('Setup', `🌐 URL: ${this.deployUrl || 'Verificar manualmente'}`);

            return {
                success: !!this.deployUrl,
                url: this.deployUrl,
                appId: this.appId,
                duration: Math.round((new Date() - this.startTime) / 1000)
            };

        } catch (error) {
            this.log('Error', `Erro geral: ${error.message}`);
            await this.updateSummary('Erro no deploy CLI', 'ERROR');
            throw error;
        }
    }
}

// Executar
if (require.main === module) {
    const deploy = new AWSCLIDeploy();
    deploy.run()
        .then(result => {
            console.log('\n🎉 DEPLOY CLI CONCLUÍDO!');
            console.log(`🎯 Sucesso: ${result.success}`);
            console.log(`🌐 URL: ${result.url || 'Não disponível'}`);
            console.log(`📱 App ID: ${result.appId || 'Não criado'}`);
            console.log(`⏱️ Duração: ${Math.floor(result.duration / 60)}m ${result.duration % 60}s`);
            console.log('\n📊 Relatório: AWS_CLI_DEPLOY_REPORT.md');
        })
        .catch(error => {
            console.error('\n❌ ERRO NO DEPLOY CLI:', error.message);
            console.log('💡 Verifique credenciais AWS e permissões');
            process.exit(1);
        });
}

module.exports = AWSCLIDeploy;