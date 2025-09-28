# 🛡️ DIRETRIZES DE DESENVOLVIMENTO - DoctorQuest

## Princípios Fundamentais: SPS (Segurança, Performance, Escalabilidade)

---

## 🔒 SEGURANÇA (Security First)

### 🛡️ Autenticação e Autorização
- **SEMPRE** validar autenticação antes de qualquer operação
- Usar RLS (Row Level Security) no Supabase para TODAS as tabelas
- **JAMAIS** expor dados sensíveis no frontend
- Implementar rate limiting em APIs críticas
- Validar TODOS os inputs do usuário (client + server)

### 🔐 Proteção de Dados
```typescript
// ✅ CORRETO: Validação server-side
export async function validateUserAccess(userId: string, resourceId: string) {
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('id', resourceId)
    .eq('user_id', userId) // RLS automático
    .single()

  if (error) throw new Error('Acesso negado')
  return data
}

// ❌ INCORRETO: Confiar apenas no frontend
if (user.role === 'admin') {
  // Não é seguro!
}
```

### 🔒 Variáveis de Ambiente
- **NUNCA** commitar secrets no código
- Usar `NEXT_PUBLIC_` apenas para variáveis realmente públicas
- Validar todas as env vars na inicialização
- Rotacionar keys periodicamente

### 🛡️ Headers de Segurança
```typescript
// next.config.js - Headers obrigatórios
const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  }
]
```

---

## ⚡ PERFORMANCE (Speed Matters)

### 🚀 Carregamento e Renderização
- Usar `lazy loading` para componentes pesados
- Implementar `React.memo` em componentes que re-renderizam
- Otimizar imagens com `next/image`
- Code splitting por rota/feature

### 📊 Otimização de Dados
```typescript
// ✅ CORRETO: Buscar apenas dados necessários
const { data } = await supabase
  .from('courses')
  .select('id, title, thumbnail, progress') // Específico
  .limit(10)

// ❌ INCORRETO: Buscar tudo
const { data } = await supabase
  .from('courses')
  .select('*') // Muitos dados desnecessários
```

### 🔄 Cache Estratégico
- Cache de dados estáticos com `useSWR` ou `React Query`
- Cache de imagens e assets
- Service Worker para cache offline
- Invalidação inteligente de cache

### ⚡ Bundle Optimization
```typescript
// ✅ CORRETO: Import específico
import { Button } from '@/components/ui/button'

// ❌ INCORRETO: Import geral
import * as UI from '@/components/ui'
```

### 📱 Performance Mobile
- Lazy loading de imagens
- Debounce em inputs de busca
- Virtualization para listas longas
- Minimizar JavaScript crítico

---

## 📈 ESCALABILIDADE (Growth Ready)

### 🏗️ Arquitetura Modular
```
src/
├── features/           # Features isoladas
│   ├── auth/
│   ├── courses/
│   └── dashboard/
├── shared/            # Código compartilhado
│   ├── components/
│   ├── hooks/
│   └── utils/
└── core/              # Lógica central
    ├── services/
    └── types/
```

### 🔌 Separação de Responsabilidades
```typescript
// ✅ CORRETO: Service Layer
class CourseService {
  async getCourses(filters: CourseFilters) {
    // Lógica de negócio isolada
  }
}

// Component apenas apresentação
function CourseList() {
  const { courses, loading } = useCourses()
  // Apenas UI logic
}
```

### 📦 Gestão de Estado
- **Zustand** para estado global simples
- **Context** para estado de feature específica
- **SWR/React Query** para estado de servidor
- Evitar prop drilling com composition

### 🔄 API Design
```typescript
// ✅ CORRETO: RESTful e consistente
GET    /api/courses
POST   /api/courses
GET    /api/courses/:id
PUT    /api/courses/:id
DELETE /api/courses/:id

// Sempre retornar formato consistente
interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  meta?: { total: number, page: number }
}
```

### 🔧 Configuração Flexível
```typescript
// ✅ CORRETO: Feature flags
const features = {
  ENABLE_NEW_DASHBOARD: process.env.FEATURE_NEW_DASHBOARD === 'true',
  MAX_UPLOAD_SIZE: parseInt(process.env.MAX_UPLOAD_SIZE || '10485760')
}

if (features.ENABLE_NEW_DASHBOARD) {
  // Nova feature
}
```

---

## 🧪 QUALIDADE DE CÓDIGO

### 📝 TypeScript Rigoroso
```typescript
// ✅ CORRETO: Tipos explícitos
interface UserProfile {
  id: string
  name: string
  email: string
  role: 'student' | 'instructor' | 'admin'
  createdAt: Date
}

// ❌ INCORRETO: Any ou tipos implícitos
const user: any = getData()
```

### 🔍 Error Handling
```typescript
// ✅ CORRETO: Error boundaries e tratamento
try {
  const result = await riskyOperation()
  return { success: true, data: result }
} catch (error) {
  console.error('Operation failed:', error)
  return { success: false, error: error.message }
}
```

### 📖 Documentação de Código
```typescript
/**
 * Calcula o progresso do usuário em um curso
 * @param userId - ID do usuário
 * @param courseId - ID do curso
 * @returns Porcentagem de progresso (0-100)
 */
async function calculateProgress(userId: string, courseId: string): Promise<number> {
  // Implementação clara e documentada
}
```

---

## 🚀 PROCESSO DE DESENVOLVIMENTO

### 🔄 Fluxo de Trabalho
1. **Análise**: Entender requisitos de segurança/performance
2. **Design**: Pensar em escalabilidade desde o início
3. **Implementação**: Seguir guidelines SPS
4. **Testes**: Validar segurança, performance e edge cases
5. **Review**: Verificar compliance com guidelines
6. **Deploy**: Monitorar métricas pós-deploy

### 📊 Métricas Obrigatórias
- **Performance**: Core Web Vitals (LCP, FID, CLS)
- **Segurança**: Audit de vulnerabilidades
- **Escalabilidade**: Tempo de resposta sob carga

### 🛠️ Ferramentas Requeridas
- **ESLint**: Padrões de código
- **TypeScript**: Type safety
- **Lighthouse**: Performance audit
- **Sonar**: Security scan

---

## ❌ PRÁTICAS PROIBIDAS

### 🚫 Segurança
- Nunca fazer auth apenas no frontend
- Nunca expor API keys no client
- Nunca confiar em dados do usuário sem validação

### 🚫 Performance
- Nunca fazer fetch desnecessário em re-renders
- Nunca carregar bibliotecas inteiras por uma função
- Nunca bloquear thread principal com processamento pesado

### 🚫 Escalabilidade
- Nunca hardcodar valores de configuração
- Nunca criar dependências circulares
- Nunca misturar lógica de negócio com UI

---

## ✅ CHECKLIST PRE-COMMIT

- [ ] Código segue princípios SPS
- [ ] TypeScript sem errors/warnings
- [ ] Performance testada (Lighthouse > 90)
- [ ] Error handling implementado
- [ ] Documentação atualizada
- [ ] Testes passando
- [ ] Não há secrets expostos

---

**Lembre-se**: Todo código deve priorizar SEGURANÇA → PERFORMANCE → ESCALABILIDADE, nesta ordem.

**Última atualização**: ${new Date().toLocaleString('pt-BR')}