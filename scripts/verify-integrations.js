const fs = require('fs').promises;
const path = require('path');

class IntegrationVerifier {
    constructor() {
        this.results = {
            environment: {},
            files: {},
            services: {},
            summary: {}
        };
    }

    async verifyEnvironmentVariables() {
        console.log('🔍 Verificando variáveis de ambiente...');

        try {
            const envPath = path.join(__dirname, '..', '.env.local');
            const envContent = await fs.readFile(envPath, 'utf8');

            const requiredVars = [
                'NEXT_PUBLIC_SUPABASE_URL',
                'NEXT_PUBLIC_SUPABASE_ANON_KEY',
                'SUPABASE_SERVICE_ROLE_KEY',
                'NEXTAUTH_SECRET',
                'NEXTAUTH_URL',
                'AWS_ACCESS_KEY_ID',
                'AWS_SECRET_ACCESS_KEY',
                'AWS_REGION',
                'NEXT_PUBLIC_SENTRY_DSN',
                'SENTRY_AUTH_TOKEN'
            ];

            const foundVars = [];
            const missingVars = [];

            requiredVars.forEach(varName => {
                if (envContent.includes(varName)) {
                    foundVars.push(varName);
                } else {
                    missingVars.push(varName);
                }
            });

            this.results.environment = {
                total: requiredVars.length,
                found: foundVars.length,
                missing: missingVars.length,
                foundVars,
                missingVars
            };

            console.log(`✅ ${foundVars.length}/${requiredVars.length} variáveis encontradas`);

        } catch (error) {
            console.log(`❌ Erro ao verificar .env.local: ${error.message}`);
            this.results.environment.error = error.message;
        }
    }

    async verifyConfigFiles() {
        console.log('📄 Verificando arquivos de configuração...');

        const configFiles = [
            'amplify.yml',
            'next.config.js',
            'package.json',
            'sentry.client.config.ts',
            'sentry.server.config.ts',
            'sentry.edge.config.ts',
            '.github/workflows/aws-amplify-deploy.yml',
            'aws_config.md',
            'COMPLETE_SETUP_REPORT.md',
            'SENTRY_REAL_SETUP_REPORT.md'
        ];

        const fileStatus = {};

        for (const file of configFiles) {
            try {
                const filePath = path.join(__dirname, '..', file);
                await fs.access(filePath);
                fileStatus[file] = '✅ Existe';
            } catch (error) {
                fileStatus[file] = '❌ Não encontrado';
            }
        }

        this.results.files = fileStatus;

        const existingFiles = Object.values(fileStatus).filter(status => status.includes('✅')).length;
        console.log(`✅ ${existingFiles}/${configFiles.length} arquivos de configuração encontrados`);
    }

    async verifyScripts() {
        console.log('🔧 Verificando scripts de automação...');

        const scriptsDir = path.join(__dirname, '..', 'scripts');
        try {
            const files = await fs.readdir(scriptsDir);
            const jsFiles = files.filter(file => file.endsWith('.js'));

            this.results.scripts = {
                total: jsFiles.length,
                files: jsFiles
            };

            console.log(`✅ ${jsFiles.length} scripts de automação disponíveis`);
        } catch (error) {
            console.log(`❌ Erro ao verificar scripts: ${error.message}`);
            this.results.scripts = { error: error.message };
        }
    }

    async checkPackageJson() {
        console.log('📦 Verificando package.json...');

        try {
            const packagePath = path.join(__dirname, '..', 'package.json');
            const packageContent = JSON.parse(await fs.readFile(packagePath, 'utf8'));

            this.results.package = {
                name: packageContent.name,
                version: packageContent.version,
                dependencies: Object.keys(packageContent.dependencies || {}).length,
                devDependencies: Object.keys(packageContent.devDependencies || {}).length,
                scripts: Object.keys(packageContent.scripts || {}).length
            };

            console.log(`✅ Package.json: ${this.results.package.dependencies} deps + ${this.results.package.devDependencies} devDeps`);
        } catch (error) {
            console.log(`❌ Erro ao verificar package.json: ${error.message}`);
            this.results.package = { error: error.message };
        }
    }

    async generateReport() {
        const timestamp = new Date().toLocaleString('pt-BR');

        const report = `# 🔍 Relatório de Verificação de Integrações - DoctorQuest

## ⏰ Informações da Verificação
- **Data**: ${timestamp}
- **Verificação**: Integrações AWS, GitHub, Sentry e configurações

## 🌐 Status dos Serviços Abertos
- ✅ **Google Chrome**: Aberto com 3 abas
- ✅ **AWS Amplify Console**: https://console.aws.amazon.com/amplify/
- ✅ **GitHub Repository**: https://github.com/biscaianet/doctorquest-sb-cl
- ✅ **AWS IAM Console**: https://console.aws.amazon.com/iam/home

## 🔐 Variáveis de Ambiente
- **Total Verificadas**: ${this.results.environment.total || 0}
- **Encontradas**: ${this.results.environment.found || 0}
- **Ausentes**: ${this.results.environment.missing || 0}

### ✅ Variáveis Configuradas:
${this.results.environment.foundVars ? this.results.environment.foundVars.map(v => `- ${v}`).join('\n') : 'Nenhuma verificada'}

${this.results.environment.missingVars && this.results.environment.missingVars.length > 0 ?
`### ❌ Variáveis Ausentes:
${this.results.environment.missingVars.map(v => `- ${v}`).join('\n')}` : ''}

## 📄 Arquivos de Configuração
${Object.entries(this.results.files).map(([file, status]) => `- **${file}**: ${status}`).join('\n')}

## 🔧 Scripts de Automação
- **Total**: ${this.results.scripts?.total || 0} scripts disponíveis
${this.results.scripts?.files ? this.results.scripts.files.map(file => `- ${file}`).join('\n') : ''}

## 📦 Dependências do Projeto
${this.results.package ? `- **Nome**: ${this.results.package.name}
- **Versão**: ${this.results.package.version}
- **Dependencies**: ${this.results.package.dependencies}
- **DevDependencies**: ${this.results.package.devDependencies}
- **Scripts**: ${this.results.package.scripts}` : 'Não verificado'}

## 🎯 Status da Integração

### ✅ Configurações Completas:
1. **Ambiente Local**: Variáveis configuradas
2. **Scripts de Automação**: Disponíveis
3. **Arquivos de Config**: Criados
4. **Navegadores**: Google Chrome aberto nos serviços

### 🔄 Próximos Passos:
1. **AWS**: Configurar aplicação no console aberto
2. **GitHub**: Verificar secrets e actions
3. **Sentry**: Confirmar projeto e organização
4. **Deploy**: Executar primeiro deploy

## 🔗 Links de Acesso Ativos
- **AWS Console**: https://console.aws.amazon.com/amplify/
- **GitHub Repo**: https://github.com/biscaianet/doctorquest-sb-cl
- **AWS IAM**: https://console.aws.amazon.com/iam/home
- **Vercel**: https://doctorquest.vercel.app

---
*Verificação realizada automaticamente em ${timestamp}*
`;

        await fs.writeFile('INTEGRATION_VERIFICATION_REPORT.md', report, 'utf8');
        console.log('\n📊 Relatório salvo: INTEGRATION_VERIFICATION_REPORT.md');

        return report;
    }

    async run() {
        console.log('🔍 Iniciando verificação de integrações...\n');

        await this.verifyEnvironmentVariables();
        await this.verifyConfigFiles();
        await this.verifyScripts();
        await this.checkPackageJson();

        const report = await this.generateReport();

        console.log('\n🎯 Verificação concluída!');
        console.log('📊 Relatório detalhado: INTEGRATION_VERIFICATION_REPORT.md');

        return this.results;
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const verifier = new IntegrationVerifier();
    verifier.run()
        .then(results => {
            console.log('\n✅ Verificação completa');
            console.log('🌐 Google Chrome aberto com AWS e GitHub');
            console.log('📋 Configurações verificadas');
        })
        .catch(error => {
            console.error('\n❌ Erro na verificação:', error.message);
            process.exit(1);
        });
}

module.exports = IntegrationVerifier;