# DoctorQuest - Comandos de Desenvolvimento

Este arquivo contém comandos úteis para desenvolvimento e manutenção do projeto DoctorQuest.

## 🚀 Comandos Essenciais

### Executar o projeto em desenvolvimento
```bash
npm run dev
```

### Build para produção
```bash
npm run build
npm run start
```

### Verificação de código
```bash
npm run lint
npm run type-check
```

## 🛠 Comandos de Setup

### Instalar dependências
```bash
npm install
```

### Configurar Supabase (primeira vez)
1. Criar projeto no Supabase
2. Copiar URL e Anon Key para .env.local
3. Executar schema SQL no Supabase SQL Editor

## 📊 Status do Projeto

### ✅ Implementado
- Estrutura base Next.js 14 com TypeScript
- Sistema de autenticação completo (Supabase Auth)
- Dashboard com estatísticas do usuário
- Componentes UI customizados
- Sistema de navegação responsivo
- Middleware de proteção de rotas
- Services para banco de dados
- Sistema de conquistas e gamificação
- Design system baseado no DoctorQuest

### 🚧 Próximas Etapas
1. Implementar páginas de cursos com upload de conteúdo
2. Desenvolver sistema de quiz interativo
3. Criar jogo de análise de imagens médicas
4. Configurar sistema de upload (PDFs/vídeos)
5. Deploy no Vercel

## 🔧 Variáveis de Ambiente Necessárias

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

## 📁 Estrutura Principal

```
src/
├── app/                 # Next.js App Router
├── components/          # Componentes React
├── lib/                 # Utilitários e services
├── hooks/               # Hooks customizados
├── types/               # Tipos TypeScript
└── store/               # Estado global
```

## 🎨 Design System

- **Cores primárias**: Verde #1FB98A, Violeta #6C4FE6
- **Fonte**: Inter (Google Fonts)
- **Framework CSS**: Tailwind CSS
- **Componentes**: Radix UI + componentes customizados

## 🚀 Deploy

### Vercel (Configurado)
- Push para main → deploy automático
- Configurar env vars no dashboard Vercel
- Domain custom: doctorquest.vercel.app

## 📝 Comandos de Desenvolvimento Úteis

### Limpar cache Next.js
```bash
rm -rf .next
npm run dev
```

### Instalar nova dependência
```bash
npm install <package-name>
npm install -D <dev-package-name>
```

### Gerar tipos Supabase
```bash
npx supabase gen types typescript --project-id <project-id> > src/lib/supabase/types.ts
```

## 🐛 Troubleshooting

### Erro de autenticação
- Verificar env vars do Supabase
- Checar configuração RLS no Supabase
- Limpar cookies do navegador

### Erro de build
- Executar `npm run type-check`
- Verificar imports não utilizados
- Checar sintaxe TypeScript

### Erro de estilo
- Verificar classes Tailwind
- Executar `npm run dev` para recompilação
- Checar conflitos CSS

## 🔒 DOCUMENTAÇÃO DE PROTEÇÃO E CONTROLE

### 📋 Arquivos de Governança
- `LAYOUT_PROTECTION.md` - **REGRAS CRÍTICAS**: Layout definitivo protegido
- `DEVELOPMENT_GUIDELINES.md` - Diretrizes SPS (Segurança, Performance, Escalabilidade)
- `VERSION_CONTROL.md` - Sistema de versionamento e backup
- `CHANGELOG.md` - Histórico completo de implementações

### ⚠️ REGRAS OBRIGATÓRIAS
1. **Layout PROTEGIDO**: Não alterar cores, tipografia, componentes UI
2. **Princípio SPS**: Sempre priorizar Segurança → Performance → Escalabilidade
3. **Backup obrigatório**: Antes de mudanças críticas
4. **Documentação**: Atualizar changelog a cada implementação

## 📞 Suporte
Para dúvidas sobre o código ou arquitetura, consulte:
- README.md (documentação completa)
- LAYOUT_PROTECTION.md (regras de layout)
- DEVELOPMENT_GUIDELINES.md (boas práticas)
- VERSION_CONTROL.md (controle de versão)
- Comentários no código
- Tipos TypeScript para interfaces