#!/usr/bin/env node

/**
 * Script para configurar e testar Sentry no DoctorQuest
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

class SentrySetup {
    constructor() {
        this.sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
        this.sentryToken = process.env.SENTRY_AUTH_TOKEN;
        this.sentryOrg = process.env.SENTRY_ORG || 'doctorquest';
        this.sentryProject = process.env.SENTRY_PROJECT || 'doctorquest-platform';
    }

    checkEnvironmentVariables() {
        console.log('🔍 Verificando variáveis de ambiente do Sentry...\n');

        const checks = [
            {
                name: 'NEXT_PUBLIC_SENTRY_DSN',
                value: this.sentryDsn,
                required: true,
                description: 'DSN do projeto Sentry'
            },
            {
                name: 'SENTRY_AUTH_TOKEN',
                value: this.sentryToken,
                required: false,
                description: 'Token de autenticação (para releases)'
            },
            {
                name: 'SENTRY_ORG',
                value: this.sentryOrg,
                required: false,
                description: 'Nome da organização Sentry'
            },
            {
                name: 'SENTRY_PROJECT',
                value: this.sentryProject,
                required: false,
                description: 'Nome do projeto Sentry'
            }
        ];

        let allRequiredPresent = true;

        checks.forEach(check => {
            const status = check.value ? '✅' : (check.required ? '❌' : '⚠️');
            const statusText = check.value ?
                (check.name.includes('TOKEN') ? 'Configurado' : 'Configurado') :
                'Não configurado';

            console.log(`${status} ${check.name}: ${statusText}`);
            console.log(`   ${check.description}`);

            if (check.value && check.name === 'NEXT_PUBLIC_SENTRY_DSN') {
                const dsnValid = this.validateDsn(check.value);
                console.log(`   ${dsnValid ? '✅ DSN válido' : '❌ DSN inválido'}`);
            }

            console.log('');

            if (check.required && !check.value) {
                allRequiredPresent = false;
            }
        });

        return allRequiredPresent;
    }

    validateDsn(dsn) {
        // Validar formato do DSN
        const dsnRegex = /^https:\/\/[a-f0-9]+@[a-f0-9]+\.ingest\.sentry\.io\/[0-9]+$/;
        return dsnRegex.test(dsn);
    }

    checkSentryFiles() {
        console.log('📁 Verificando arquivos de configuração do Sentry...\n');

        const files = [
            {
                path: 'sentry.client.config.ts',
                description: 'Configuração do cliente (browser)'
            },
            {
                path: 'sentry.server.config.ts',
                description: 'Configuração do servidor'
            },
            {
                path: 'sentry.edge.config.ts',
                description: 'Configuração edge runtime'
            },
            {
                path: 'next.config.js',
                description: 'Configuração Next.js com Sentry'
            }
        ];

        let allFilesPresent = true;

        files.forEach(file => {
            const fullPath = path.join(process.cwd(), file.path);
            const exists = fs.existsSync(fullPath);

            console.log(`${exists ? '✅' : '❌'} ${file.path}`);
            console.log(`   ${file.description}`);

            if (exists && file.path === 'next.config.js') {
                const content = fs.readFileSync(fullPath, 'utf8');
                const hasSentry = content.includes('withSentryConfig') || content.includes('@sentry');
                console.log(`   ${hasSentry ? '✅ Sentry integrado' : '⚠️  Sentry não detectado no config'}`);
            }

            console.log('');

            if (!exists) {
                allFilesPresent = false;
            }
        });

        return allFilesPresent;
    }

    checkPackageJson() {
        console.log('📦 Verificando dependências do Sentry...\n');

        try {
            const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
            const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

            const sentryPackages = [
                '@sentry/nextjs',
                '@sentry/cli'
            ];

            let allInstalled = true;

            sentryPackages.forEach(pkg => {
                const installed = deps[pkg];
                console.log(`${installed ? '✅' : '❌'} ${pkg}`);
                if (installed) {
                    console.log(`   Versão: ${installed}`);
                }
                console.log('');

                if (!installed) {
                    allInstalled = false;
                }
            });

            return allInstalled;
        } catch (error) {
            console.error('❌ Erro ao ler package.json:', error.message);
            return false;
        }
    }

    generateEnvTemplate() {
        console.log('📋 Gerando template de configuração...\n');

        const envTemplate = `# Sentry Configuration for DoctorQuest
# Adicione ao seu .env.local

# DSN do projeto (obrigatório)
# Obtenha em: https://sentry.io/settings/doctorquest/projects/doctorquest-platform/keys/
NEXT_PUBLIC_SENTRY_DSN=https://your-dsn@your-org.ingest.sentry.io/your-project-id

# Token de autenticação (opcional - para releases)
# Gere em: https://sentry.io/settings/account/api/auth-tokens/
# Scopes: project:read, project:releases, project:write, org:read
SENTRY_AUTH_TOKEN=sntrys_your_auth_token

# Configurações da organização
SENTRY_ORG=doctorquest
SENTRY_PROJECT=doctorquest-platform

# Configurações de ambiente
NODE_ENV=production
`;

        const templatePath = '.sentry-env-template';
        fs.writeFileSync(templatePath, envTemplate);

        console.log(`✅ Template salvo em: ${templatePath}`);
        console.log('📝 Copie as variáveis para seu .env.local\n');
    }

    createTestPage() {
        console.log('🧪 Criando página de teste do Sentry...\n');

        const testPageContent = `import { useState } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function SentryTestPage() {
    const [testResults, setTestResults] = useState([]);

    const addResult = (test, status, message) => {
        setTestResults(prev => [...prev, { test, status, message, timestamp: new Date().toLocaleTimeString() }]);
    };

    const testError = () => {
        try {
            throw new Error('🧪 Teste Sentry - DoctorQuest Error Test');
        } catch (error) {
            Sentry.captureException(error);
            addResult('Error Test', 'success', 'Erro enviado para Sentry');
        }
    };

    const testMessage = () => {
        Sentry.captureMessage('🧪 Teste Sentry - DoctorQuest Message Test', 'info');
        addResult('Message Test', 'success', 'Mensagem enviada para Sentry');
    };

    const testUserContext = () => {
        Sentry.setUser({
            id: 'test-user-123',
            email: 'test@doctorquest.com',
            username: 'TestUser'
        });
        Sentry.setTag('test', 'user-context');
        Sentry.captureMessage('🧪 Teste com contexto de usuário');
        addResult('User Context', 'success', 'Contexto de usuário definido');
    };

    const testPerformance = () => {
        const transaction = Sentry.startTransaction({
            name: 'DoctorQuest Performance Test',
            op: 'test'
        });

        Sentry.getCurrentHub().configureScope(scope => scope.setSpan(transaction));

        setTimeout(() => {
            transaction.finish();
            addResult('Performance', 'success', 'Transação de performance enviada');
        }, 1000);
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1>🛡️ Teste do Sentry - DoctorQuest</h1>

            <div style={{ marginBottom: '2rem' }}>
                <p>Use os botões abaixo para testar diferentes funcionalidades do Sentry:</p>
            </div>

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
                <button
                    onClick={testError}
                    style={{ padding: '1rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    🚫 Testar Error
                </button>

                <button
                    onClick={testMessage}
                    style={{ padding: '1rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    📝 Testar Message
                </button>

                <button
                    onClick={testUserContext}
                    style={{ padding: '1rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    👤 Testar User Context
                </button>

                <button
                    onClick={testPerformance}
                    style={{ padding: '1rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    ⚡ Testar Performance
                </button>
            </div>

            {testResults.length > 0 && (
                <div>
                    <h2>📊 Resultados dos Testes</h2>
                    <div style={{ backgroundColor: '#f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                        {testResults.map((result, index) => (
                            <div key={index} style={{ marginBottom: '0.5rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '4px' }}>
                                <strong>{result.test}</strong> -
                                <span style={{ color: result.status === 'success' ? '#10b981' : '#ef4444' }}>
                                    {result.status === 'success' ? ' ✅' : ' ❌'}
                                </span>
                                <br />
                                <small>{result.message} ({result.timestamp})</small>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
                <h3>📝 Instruções</h3>
                <ol>
                    <li>Execute os testes clicando nos botões</li>
                    <li>Vá para <a href="https://sentry.io" target="_blank" rel="noopener noreferrer">sentry.io</a></li>
                    <li>Verifique se os eventos aparecem em Issues</li>
                    <li>Confirme que o contexto de usuário foi aplicado</li>
                    <li>Verifique transações em Performance</li>
                </ol>
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <a
                    href="/"
                    style={{ padding: '0.5rem 1rem', backgroundColor: '#6b7280', color: 'white', textDecoration: 'none', borderRadius: '4px' }}
                >
                    ← Voltar ao Dashboard
                </a>
            </div>
        </div>
    );
}`;

        const testDir = path.join('src', 'app', 'test-sentry');
        const testFilePath = path.join(testDir, 'page.tsx');

        try {
            // Criar diretório se não existir
            if (!fs.existsSync(testDir)) {
                fs.mkdirSync(testDir, { recursive: true });
            }

            // Criar arquivo de teste
            fs.writeFileSync(testFilePath, testPageContent);

            console.log(`✅ Página de teste criada: ${testFilePath}`);
            console.log('🌐 Acesse: http://localhost:3000/test-sentry\n');
        } catch (error) {
            console.error('❌ Erro ao criar página de teste:', error.message);
        }
    }

    printInstructions() {
        console.log('📋 Próximos Passos:\n');

        if (!this.sentryDsn) {
            console.log('1. 🔗 Crie projeto no Sentry:');
            console.log('   https://sentry.io/signup/');
            console.log('   - Organização: doctorquest');
            console.log('   - Projeto: doctorquest-platform');
            console.log('   - Plataforma: Next.js\n');

            console.log('2. 📋 Copie o DSN e adicione ao .env.local:');
            console.log('   NEXT_PUBLIC_SENTRY_DSN=https://...@...ingest.sentry.io/...\n');

            console.log('3. 🔄 Execute novamente este script');
            console.log('   node scripts/setup-sentry.js\n');
        } else {
            console.log('1. ✅ Sentry configurado com sucesso!\n');

            console.log('2. 🧪 Teste a integração:');
            console.log('   npm run dev');
            console.log('   http://localhost:3000/test-sentry\n');

            console.log('3. 🚀 Verifique no Sentry:');
            console.log('   https://sentry.io/organizations/doctorquest/\n');
        }

        if (!this.sentryToken) {
            console.log('4. 🔑 (Opcional) Gere Auth Token para releases:');
            console.log('   https://sentry.io/settings/account/api/auth-tokens/');
            console.log('   Adicione SENTRY_AUTH_TOKEN ao .env.local\n');
        }

        console.log('📖 Documentação completa: SENTRY_SETUP.md');
    }

    async run() {
        console.log('🛡️ Setup do Sentry - DoctorQuest\n');
        console.log('=' .repeat(50) + '\n');

        // Verificar variáveis de ambiente
        const envOk = this.checkEnvironmentVariables();

        // Verificar arquivos
        const filesOk = this.checkSentryFiles();

        // Verificar dependências
        const depsOk = this.checkPackageJson();

        // Gerar template se necessário
        if (!envOk) {
            this.generateEnvTemplate();
        }

        // Criar página de teste se Sentry estiver configurado
        if (envOk && filesOk) {
            this.createTestPage();
        }

        // Instruções finais
        console.log('=' .repeat(50) + '\n');
        this.printInstructions();

        // Status final
        const status = envOk && filesOk && depsOk ?
            '✅ Sentry está configurado e pronto!' :
            '⚠️  Configuração incompleta. Siga os próximos passos.';

        console.log(`\n${status}`);
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const setup = new SentrySetup();
    setup.run().catch(console.error);
}

module.exports = { SentrySetup };