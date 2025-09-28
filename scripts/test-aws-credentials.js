#!/usr/bin/env node

/**
 * Script para testar credenciais AWS
 */

const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');
require('dotenv').config({ path: '.env.local' });

const EXPECTED_ACCOUNT_ID = '506720245216';
const REGION = 'us-east-1';

async function testCredentials() {
    console.log('🔐 Testando credenciais AWS...\n');

    // Verificar variáveis de ambiente
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
    const region = process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || REGION;

    console.log('📋 Verificando configuração:');
    console.log(`  AWS_ACCESS_KEY_ID: ${accessKeyId ? '✅ Definida' : '❌ Não definida'}`);
    console.log(`  AWS_SECRET_ACCESS_KEY: ${secretAccessKey ? '✅ Definida' : '❌ Não definida'}`);
    console.log(`  AWS_REGION: ${region}\n`);

    if (!accessKeyId || !secretAccessKey) {
        console.log('❌ Credenciais AWS não encontradas!');
        console.log('\n📝 Configure as credenciais:');
        console.log('1. Adicione ao .env.local:');
        console.log('   AWS_ACCESS_KEY_ID=AKIA...');
        console.log('   AWS_SECRET_ACCESS_KEY=...');
        console.log('   AWS_REGION=us-east-1');
        console.log('\n2. Ou configure ~/.aws/credentials');
        console.log('\n3. Veja: AWS_CREDENTIALS_SETUP.md');
        process.exit(1);
    }

    try {
        console.log('🌐 Testando conexão com AWS...');

        const client = new STSClient({
            region: region,
            credentials: {
                accessKeyId: accessKeyId,
                secretAccessKey: secretAccessKey
            }
        });

        const command = new GetCallerIdentityCommand({});
        const response = await client.send(command);

        console.log('\n✅ Credenciais AWS válidas!');
        console.log(`  Account: ${response.Account}`);
        console.log(`  User ARN: ${response.Arn}`);
        console.log(`  User ID: ${response.UserId}`);

        // Verificar conta
        if (response.Account === EXPECTED_ACCOUNT_ID) {
            console.log('✅ Conta AWS correta!');
        } else {
            console.log(`⚠️  Conta diferente do esperado (esperado: ${EXPECTED_ACCOUNT_ID})`);
        }

        // Testar permissões do Amplify
        console.log('\n🔍 Testando permissões do Amplify...');

        const { AmplifyClient, ListAppsCommand } = require('@aws-sdk/client-amplify');

        const amplifyClient = new AmplifyClient({
            region: region,
            credentials: {
                accessKeyId: accessKeyId,
                secretAccessKey: secretAccessKey
            }
        });

        try {
            const appsResponse = await amplifyClient.send(new ListAppsCommand({}));
            console.log(`✅ Amplify acessível - ${appsResponse.apps.length} apps encontrados`);

            if (appsResponse.apps.length > 0) {
                console.log('\n📱 Apps existentes:');
                appsResponse.apps.forEach(app => {
                    console.log(`  - ${app.name} (${app.appId})`);
                });
            }
        } catch (amplifyError) {
            console.log('❌ Erro ao acessar Amplify:', amplifyError.message);
            if (amplifyError.message.includes('AccessDenied')) {
                console.log('💡 Adicione a política AmplifyFullAccess ao usuário IAM');
            }
        }

        console.log('\n🚀 Pronto para deploy!');
        console.log('Execute: node scripts/deploy-aws-auto.js');

    } catch (error) {
        console.error('\n❌ Erro ao testar credenciais:', error.message);

        if (error.message.includes('InvalidUserID.NotFound')) {
            console.log('💡 Verifique se o Account ID está correto');
        } else if (error.message.includes('SignatureDoesNotMatch')) {
            console.log('💡 Verifique se as credenciais estão corretas');
        } else if (error.message.includes('TokenRefreshRequired')) {
            console.log('💡 Token expirou, gere novas credenciais');
        }

        console.log('\n📖 Consulte: AWS_CREDENTIALS_SETUP.md');
        process.exit(1);
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    testCredentials().catch(console.error);
}

module.exports = { testCredentials };