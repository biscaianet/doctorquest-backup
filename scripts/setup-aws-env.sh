#!/bin/bash

# Script para configurar variáveis de ambiente no AWS Amplify
# Uso: ./scripts/setup-aws-env.sh <app-id>

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar parâmetros
if [ $# -eq 0 ]; then
    echo -e "${RED}Erro: APP_ID não fornecido${NC}"
    echo "Uso: $0 <amplify-app-id>"
    exit 1
fi

APP_ID=$1

echo -e "${GREEN}🚀 Configurando variáveis de ambiente para Amplify App: $APP_ID${NC}"

# Verificar se AWS CLI está instalado
if ! command -v aws &> /dev/null; then
    echo -e "${RED}AWS CLI não está instalado. Por favor, instale primeiro.${NC}"
    exit 1
fi

# Verificar se .env.local existe
if [ ! -f .env.local ]; then
    echo -e "${RED}.env.local não encontrado. Copie .env.template para .env.local primeiro.${NC}"
    exit 1
fi

echo -e "${YELLOW}Lendo variáveis de .env.local...${NC}"

# Função para adicionar variável no Amplify
add_env_var() {
    local key=$1
    local value=$2

    if [ ! -z "$value" ] && [ "$value" != "your_"* ] && [ "$value" != "<"* ]; then
        echo -e "  Adicionando: ${GREEN}$key${NC}"
        aws amplify update-app \
            --app-id $APP_ID \
            --environment-variables $key="$value" \
            --no-cli-pager 2>/dev/null || true
    fi
}

# Ler e processar .env.local
while IFS='=' read -r key value; do
    # Ignorar comentários e linhas vazias
    if [[ ! "$key" =~ ^# ]] && [ ! -z "$key" ]; then
        # Remover aspas se existirem
        value="${value%\"}"
        value="${value#\"}"
        value="${value%\'}"
        value="${value#\'}"

        add_env_var "$key" "$value"
    fi
done < .env.local

# Adicionar variáveis específicas de produção
echo -e "${YELLOW}Adicionando variáveis específicas de produção...${NC}"

# Obter domínio do Amplify
AMPLIFY_DOMAIN=$(aws amplify get-app --app-id $APP_ID --query 'app.defaultDomain' --output text)
PRODUCTION_URL="https://master.$AMPLIFY_DOMAIN"

add_env_var "NODE_ENV" "production"
add_env_var "NEXTAUTH_URL" "$PRODUCTION_URL"
add_env_var "NEXT_PUBLIC_BASE_URL" "$PRODUCTION_URL"

echo -e "${GREEN}✅ Variáveis de ambiente configuradas com sucesso!${NC}"

# Verificar status
echo -e "\n${YELLOW}Status atual das variáveis:${NC}"
aws amplify get-app \
    --app-id $APP_ID \
    --query 'app.environmentVariables' \
    --output table

echo -e "\n${GREEN}🎉 Configuração completa!${NC}"
echo -e "URL da aplicação: ${GREEN}$PRODUCTION_URL${NC}"
echo -e "\n${YELLOW}Próximos passos:${NC}"
echo "1. Verifique as variáveis no console AWS Amplify"
echo "2. Faça um novo deploy para aplicar as mudanças"
echo "3. Configure o domínio personalizado se necessário"