# 🚀 Scripts de Inicialização do DoctorQuest

Este projeto inclui vários scripts para facilitar a inicialização do servidor de desenvolvimento.

## 📁 Scripts Disponíveis

### 1. `start-server.bat` (Básico)
**Arquivo:** `start-server.bat`
**Descrição:** Script básico do Windows Batch
**Uso:** Clique duplo no arquivo ou execute via CMD

**Características:**
- ✅ Verifica Node.js e NPM
- ✅ Instala dependências se necessário
- ✅ Limpa portas ocupadas
- ✅ Inicia o servidor
- ❌ Não solicita privilégios de administrador automaticamente

---

### 2. `start-server-admin.bat` (Com Administrador)
**Arquivo:** `start-server-admin.bat`
**Descrição:** Script que solicita privilégios de administrador automaticamente
**Uso:** Clique duplo no arquivo

**Características:**
- ✅ **Solicita privilégios de administrador automaticamente**
- ✅ Verifica Node.js e NPM com versões
- ✅ Instala dependências se necessário
- ✅ Limpa cache do Next.js
- ✅ Finaliza processos Node.js existentes
- ✅ **Abre o navegador automaticamente em 10 segundos**
- ✅ Interface colorida e informativa

---

### 3. `start-server.ps1` (PowerShell Avançado)
**Arquivo:** `start-server.ps1`
**Descrição:** Script PowerShell com recursos avançados
**Uso:** Clique direito → "Executar com PowerShell" ou via PowerShell:

```powershell
# Opção 1: Executar diretamente (pode solicitar admin)
.\start-server.ps1

# Opção 2: Executar como administrador
PowerShell -ExecutionPolicy Bypass -File "start-server.ps1"
```

**Características:**
- ✅ **Solicita privilégios de administrador automaticamente**
- ✅ Verifica Node.js e NPM com detalhes
- ✅ Instala dependências com feedback detalhado
- ✅ Limpa cache do Next.js
- ✅ Finaliza processos Node.js existentes
- ✅ **Abre o navegador automaticamente**
- ✅ Interface colorida e profissional
- ✅ Tratamento de erros avançado

---

## 🎯 Recomendação de Uso

### Para Uso Diário (Recomendado):
**Use: `start-server-admin.bat`**
- Mais simples de usar (só clicar duplo)
- Solicita admin automaticamente
- Abre o navegador sozinho
- Funciona em qualquer Windows

### Para Desenvolvedores Avançados:
**Use: `start-server.ps1`**
- Interface mais bonita
- Mais informações de debug
- Melhor tratamento de erros

### Para Casos Básicos:
**Use: `start-server.bat`**
- Não precisa de privilégios especiais
- Mais simples e direto

---

## 🔧 Como Usar

### Método 1: Clique Duplo (Mais Fácil)
1. Navegue até a pasta do projeto
2. Clique duplo em `start-server-admin.bat`
3. Clique "Sim" quando solicitar privilégios de administrador
4. Aguarde o servidor inicializar
5. O navegador abrirá automaticamente

### Método 2: Via PowerShell
```powershell
# Abrir PowerShell como Administrador
# Navegar até a pasta do projeto
cd "D:\CLAUDE\doctorquest-sb-cl"

# Executar o script
.\start-server.ps1
```

### Método 3: Via CMD
```cmd
# Abrir CMD como Administrador
# Navegar até a pasta do projeto
cd /d "D:\CLAUDE\doctorquest-sb-cl"

# Executar o script
start-server-admin.bat
```

---

## 📋 O Que os Scripts Fazem

### ✅ Verificações Automáticas:
- Verifica se Node.js está instalado
- Verifica se NPM está disponível
- Verifica se o arquivo package.json existe
- Verifica se o arquivo .env.local existe

### 🔧 Preparação do Ambiente:
- Instala dependências (npm install) se necessário
- Limpa cache do Next.js (.next)
- Finaliza processos Node.js existentes
- Limpa portas ocupadas

### 🚀 Inicialização:
- Inicia o servidor de desenvolvimento (npm run dev)
- Mostra informações sobre porta e URL
- Abre o navegador automaticamente
- Monitora o status do servidor

### 🛑 Finalização:
- Permite parar o servidor com Ctrl+C
- Limpa processos ao fechar
- Mostra mensagem de finalização

---

## 🐛 Solução de Problemas

### Erro: "Node.js não encontrado"
**Solução:** Instale o Node.js de https://nodejs.org/

### Erro: "Privilégios de administrador negados"
**Solução:** Clique com botão direito no script → "Executar como administrador"

### Erro: "Port already in use"
**Solução:** Os scripts automaticamente limpam as portas, mas você pode:
- Fechar outros servidores manualmente
- Reiniciar o computador
- Usar o Task Manager para finalizar processos Node.js

### Erro: "Package.json not found"
**Solução:** Certifique-se de estar executando o script na pasta raiz do projeto

### PowerShell: "Execution Policy"
**Solução:** Execute o PowerShell como administrador e rode:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 📞 Suporte

Se os scripts não funcionarem:
1. Verifique se o Node.js está instalado
2. Execute como administrador
3. Verifique se está na pasta correta do projeto
4. Consulte os logs de erro na tela

---

**Desenvolvido para o projeto DoctorQuest** 🏥💻