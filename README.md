# DoctorQuest - Plataforma Educacional Médica

Uma plataforma educacional médica gamificada com quizzes interativos, análise de imagens médicas e sistema de conquistas para estudantes e profissionais em especialização.

## 🚀 Características

- **Autenticação segura** com Supabase Auth
- **Sistema de cursos** organizados por especialidades médicas
- **Quizzes gamificados** com feedback instantâneo
- **Jogo de análise de imagens médicas** interativo
- **Sistema de conquistas** para motivar o aprendizado
- **Dashboard personalizado** com progresso detalhado
- **Design responsivo** para web e dispositivos móveis
- **Integração com Supabase** para backend escalável

## 🛠 Tecnologias Utilizadas

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework de estilos utilitários
- **React Hook Form** - Gerenciamento de formulários
- **Lucide React** - Ícones modernos

### Backend & Database
- **Supabase** - Backend as a Service
  - Autenticação de usuários
  - Banco de dados PostgreSQL
  - Row Level Security (RLS)
  - Storage para arquivos
- **Supabase Auth Helpers** - Integração Next.js

### UI/UX
- **Framer Motion** - Animações suaves
- **React Hot Toast** - Notificações elegantes
- **Radix UI** - Componentes acessíveis

### DevOps & Deploy
- **Vercel** - Deploy e hosting
- **ESLint** - Linting de código
- **PostCSS** - Processamento CSS

## 🎨 Design System

### Cores Principais
- **Primary (Verde Esmeralda)**: #1FB98A
- **Secondary (Violeta Elétrico)**: #6C4FE6
- **Dark Graphite**: #1E1E2E
- **Quartz**: #DFDFD5
- **Gold**: #FFA500

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700, 800

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta no Supabase
- Conta no Vercel (para deploy)

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/doctorquest-platform.git
cd doctorquest-platform
```

### 2. Instale as dependências
```bash
npm install
# ou
yarn install
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas credenciais:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=sua_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=sua_supabase_service_role_key

# Next.js
NEXTAUTH_SECRET=seu_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# Opcional: Configurações adicionais
STRIPE_PUBLISHABLE_KEY=sua_stripe_key
STRIPE_SECRET_KEY=sua_stripe_secret
```

### 4. Configure o banco de dados Supabase

1. Acesse seu projeto no [Supabase](https://supabase.com)
2. Vá para SQL Editor
3. Execute o script SQL do arquivo `supabase/schema.sql`
4. Configure as políticas RLS conforme necessário

### 5. Execute o servidor de desenvolvimento
```bash
npm run dev
# ou
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏗 Estrutura do Projeto

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Páginas de autenticação
│   ├── dashboard/         # Dashboard principal
│   ├── courses/           # Sistema de cursos
│   ├── quiz/              # Sistema de quiz
│   ├── game/              # Jogo de imagens
│   └── layout.tsx         # Layout raiz
├── components/            # Componentes React
│   ├── ui/                # Componentes de interface
│   ├── layout/            # Componentes de layout
│   └── forms/             # Componentes de formulários
├── lib/                   # Utilitários e configurações
│   ├── supabase/          # Configuração e services
│   └── utils.ts           # Funções utilitárias
├── hooks/                 # React Hooks customizados
├── types/                 # Definições de tipos TypeScript
└── store/                 # Gerenciamento de estado
```

## 🎯 Funcionalidades Implementadas

### ✅ Concluído
- [x] Sistema de autenticação (login, registro, OAuth)
- [x] Dashboard com estatísticas do usuário
- [x] Estrutura base de cursos e módulos
- [x] Sistema de progresso e conquistas
- [x] Interface responsiva e moderna
- [x] Integração completa com Supabase
- [x] Middleware de proteção de rotas

### 🚧 Em Desenvolvimento
- [ ] Sistema completo de cursos com vídeo-aulas
- [ ] Quiz interativo com diferentes tipos de questões
- [ ] Jogo de análise de imagens médicas
- [ ] Sistema de upload de PDFs e vídeos
- [ ] Notificações em tempo real

### 📋 Planejado
- [ ] App mobile (React Native)
- [ ] Sistema de pagamentos (Stripe)
- [ ] Chat em tempo real entre alunos
- [ ] Certificados digitais
- [ ] API pública
- [ ] Integração com IA para recomendações

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório no [Vercel](https://vercel.com)
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Manual

```bash
npm run build
npm run start
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build para produção
npm run start        # Servidor de produção
npm run lint         # Verificação de código
npm run type-check   # Verificação de tipos TypeScript
```

## 🔧 Configuração Avançada

### Customização do Design System

Edite `tailwind.config.js` para personalizar cores, fonts e outros aspectos:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#1FB98A', // Sua cor primária
        },
        secondary: {
          500: '#6C4FE6', // Sua cor secundária
        }
      }
    }
  }
}
```

### Configuração do Supabase

Para configurações avançadas do Supabase, consulte:
- [Documentação Supabase Auth](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

## 📧 Suporte

Para suporte, envie um email para: suporte@doctorquest.com

## 📜 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

- **Desenvolvedor Principal** - [@seu-usuario](https://github.com/seu-usuario)

---

Feito com ❤️ para a educação médica - DoctorQuest Team