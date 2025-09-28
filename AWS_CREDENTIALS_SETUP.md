# 🔐 Configuração de Credenciais AWS - DoctorQuest

## 📋 Métodos de Configuração

### Método 1: Variáveis de Ambiente (Recomendado)

Adicione ao arquivo `.env.local`:

```env
# AWS Credentials
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1
AWS_DEFAULT_REGION=us-east-1

# Account ID para verificação
AWS_ACCOUNT_ID=506720245216
```

### Método 2: Arquivo de Configuração AWS

Crie o diretório e arquivos de configuração:

```bash
mkdir ~/.aws
```

**~/.aws/credentials:**
```ini
[default]
aws_access_key_id = AKIA...
aws_secret_access_key = ...

[doctorquest]
aws_access_key_id = AKIA...
aws_secret_access_key = ...
```

**~/.aws/config:**
```ini
[default]
region = us-east-1
output = json

[profile doctorquest]
region = us-east-1
output = json
```

## 🔑 Como Obter Credenciais AWS

### Passo 1: Acessar IAM Console

1. Acesse: https://console.aws.amazon.com/iam/
2. Login com sua conta AWS (ID: 506720245216)

### Passo 2: Criar Usuário IAM

1. Vá para **Users** → **Add user**
2. Nome: `doctorquest-deploy`
3. Select **Programmatic access**

### Passo 3: Configurar Permissões

Anexe as seguintes políticas:

**Política Personalizada para Amplify:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "amplify:*",
        "sts:GetCallerIdentity"
      ],
      "Resource": "*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "iam:PassRole"
      ],
      "Resource": "arn:aws:iam::506720245216:role/amplifyconsole-backend-role"
    }
  ]
}
```

**Ou use a política gerenciada:**
- `AmplifyFullAccess` (mais permissivo)

### Passo 4: Gerar Access Keys

1. Finalize a criação do usuário
2. Copie o **Access Key ID** e **Secret Access Key**
3. Configure no método 1 ou 2 acima

## 🚀 Executar Deploy Automatizado

Após configurar as credenciais:

```bash
# Instalar dependências (se não instaladas)
npm install @aws-sdk/client-amplify @aws-sdk/client-sts dotenv

# Executar deploy
node scripts/deploy-aws-auto.js
```

## 🔧 Verificar Configuração

Teste suas credenciais:

```javascript
// test-credentials.js
const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');

async function testCredentials() {
    try {
        const client = new STSClient({ region: 'us-east-1' });
        const response = await client.send(new GetCallerIdentityCommand({}));

        console.log('✅ Credenciais válidas!');
        console.log('Account:', response.Account);
        console.log('User ARN:', response.Arn);

        if (response.Account === '506720245216') {
            console.log('✅ Conta correta!');
        } else {
            console.log('⚠️  Conta diferente do esperado');
        }

    } catch (error) {
        console.error('❌ Erro nas credenciais:', error.message);
    }
}

testCredentials();
```

Execute com:
```bash
node test-credentials.js
```

## 🌐 Alternativa: AWS CLI

Se preferir usar AWS CLI:

```bash
# Instalar AWS CLI v2
# Windows: https://awscli.amazonaws.com/AWSCLIV2.msi
# Linux: curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"

# Configurar
aws configure
# AWS Access Key ID: [sua_key_id]
# AWS Secret Access Key: [sua_secret_key]
# Default region name: us-east-1
# Default output format: json

# Verificar
aws sts get-caller-identity

# Deploy via AWS CLI
aws amplify list-apps
```

## 🔒 Segurança

### ⚠️ IMPORTANTE:

1. **NUNCA** commite credenciais no repositório
2. Use `.env.local` (já no .gitignore)
3. Configure credenciais diferentes para dev/prod
4. Rotacione access keys regularmente
5. Use princípio de menor privilégio

### Variáveis de Ambiente para Deploy

```env
# .env.local - Adicione estas linhas
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1

# Outras variáveis necessárias para o deploy
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXTAUTH_SECRET=...
```

## 🐛 Troubleshooting

### Erro: "Cannot resolve credentials"
- Verifique se as variáveis de ambiente estão definidas
- Confirme que o arquivo `.env.local` existe e está no root
- Teste com `node test-credentials.js`

### Erro: "Access denied"
- Verifique se o usuário tem as permissões corretas
- Confirme se a região está correta (us-east-1)
- Teste com políticas mais amplas temporariamente

### Erro: "InvalidUserID.NotFound"
- Account ID pode estar incorreto
- Verifique se você está na conta certa
- Execute `aws sts get-caller-identity`

## 📞 Suporte

Para dúvidas:
1. Verifique logs do script: `node scripts/deploy-aws-auto.js`
2. Teste credenciais: `node test-credentials.js`
3. Console AWS: https://console.aws.amazon.com/amplify/
4. Documentação: https://docs.aws.amazon.com/amplify/