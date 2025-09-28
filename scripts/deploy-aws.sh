#!/bin/bash

# DoctorQuest AWS Deployment Script
# Este script prepara e faz o deploy do aplicativo para AWS Amplify

echo "🚀 Iniciando processo de deploy para AWS..."

# 1. Verificar variáveis de ambiente
echo "✅ Verificando variáveis de ambiente..."
required_vars=(
  "NEXT_PUBLIC_SUPABASE_URL"
  "NEXT_PUBLIC_SUPABASE_ANON_KEY"
  "SUPABASE_SERVICE_ROLE_KEY"
  "NEXT_PUBLIC_SENTRY_DSN"
)

for var in "${required_vars[@]}"; do
  if [ -z "${!var}" ]; then
    echo "❌ Erro: Variável $var não está definida"
    exit 1
  fi
done

# 2. Instalar dependências
echo "📦 Instalando dependências..."
npm ci

# 3. Instalar Sentry
echo "📊 Instalando Sentry..."
npm install @sentry/nextjs

# 4. Build de produção
echo "🔨 Criando build de produção..."
npm run build

# 5. Validação do build
echo "✔️ Validando build..."
if [ ! -d ".next" ]; then
  echo "❌ Erro: Build falhou - diretório .next não encontrado"
  exit 1
fi

echo "✅ Build completo e validado!"
echo ""
echo "📌 Próximos passos:"
echo "1. Configure o AWS Amplify Console"
echo "2. Conecte este repositório ao Amplify"
echo "3. Configure as variáveis de ambiente no Amplify Console"
echo "4. Inicie o deploy através do console AWS"