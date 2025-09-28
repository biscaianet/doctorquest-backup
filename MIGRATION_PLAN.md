# 🚀 Plano de Migração para Supabase

Este documento detalha o plano completo para migrar os dados estáticos do curso ECG para o banco de dados Supabase antes da publicação no Vercel.

## 📋 Status Atual

### ✅ **Preparado para Migração**
- [x] Tipos TypeScript para entidades do banco (`src/types/database.ts`)
- [x] Schema SQL completo (`database/migration-schema.sql`)
- [x] Serviços abstratos de dados (`src/services/`)
- [x] Estrutura de tabelas otimizada
- [x] Políticas de segurança RLS
- [x] Índices de performance

### 📊 **Dados Atuais (Estáticos)**
- **Localização**: `src/data/ecg-course*.ts` e `src/data/questionario-modulo-*.ts`
- **Estrutura**: Objetos JavaScript/TypeScript hardcoded
- **Limitações**: Sem progresso de usuário, sem analytics, bundle pesado

## 🎯 Objetivos da Migração

1. **Performance**: Reduzir tamanho do bundle JS
2. **Escalabilidade**: Suportar múltiplos cursos e usuários
3. **Funcionalidades**: Progresso, analytics, administração
4. **Segurança**: Dados sensíveis fora do código
5. **Manutenção**: Atualizações sem redeploy

## 🗄️ Estrutura do Banco de Dados

### **Tabelas Principais**
```
courses (curso principal)
├── modules (módulos do curso)
│   └── lessons (aulas)
│       ├── materials (materiais para download)
│       └── quizzes (questionários)
│           ├── questions (perguntas)
│           └── answers (respostas)
```

### **Tabelas de Progresso**
```
user_course_progress (progresso no curso)
user_lesson_progress (progresso por aula)
quiz_attempts (tentativas de quiz)
quiz_user_answers (respostas do usuário)
enrollments (matrículas)
```

### **Tabelas de Analytics**
```
course_analytics (estatísticas do curso)
migration_mappings (mapeamento IDs estáticos → banco)
```

## 🔧 Processo de Migração

### **Fase 1: Preparação do Ambiente**
```bash
# 1. Configurar variáveis de ambiente
NEXT_PUBLIC_USE_DATABASE=false  # Para testes
SUPABASE_URL=sua_url_supabase
SUPABASE_ANON_KEY=sua_chave_anonima
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service

# 2. Executar schema no Supabase
# Copiar conteúdo de database/migration-schema.sql
# Colar no SQL Editor do Supabase
```

### **Fase 2: Script de Migração de Dados**
```typescript
// Script a ser criado: scripts/migrate-data.ts
import { courseService } from '@/services/courseService'
import { ecgCourse } from '@/data/ecg-course'

async function migrateStaticDataToSupabase() {
  // 1. Migrar curso principal
  // 2. Migrar módulos
  // 3. Migrar aulas
  // 4. Migrar questionários
  // 5. Migrar perguntas e respostas
  // 6. Criar mapeamento de IDs
}
```

### **Fase 3: Implementação dos Serviços**
1. **Completar DatabaseCourseService**: Implementar queries Supabase
2. **Completar DatabaseProgressService**: Implementar tracking de progresso
3. **Criar AdminService**: Para gerenciamento de conteúdo
4. **Criar AnalyticsService**: Para métricas e relatórios

### **Fase 4: Atualização dos Componentes**
- Modificar componentes para usar os novos serviços
- Implementar loading states
- Adicionar error handling
- Implementar cache client-side

## 🔄 Compatibilidade Durante Migração

### **Environment Flags**
```typescript
// .env.local
NEXT_PUBLIC_USE_DATABASE=false  # Desenvolvimento com dados estáticos
NEXT_PUBLIC_USE_DATABASE=true   # Produção com Supabase
```

### **Serviços Abstratos**
Os serviços já estão preparados para alternância:
- `courseService` - Detecta automaticamente a fonte de dados
- `progressService` - localStorage vs Supabase
- Interface consistente independente da implementação

## 📝 Checklist de Migração

### **Pré-Migração**
- [ ] Backup dos dados estáticos atuais
- [ ] Configurar projeto Supabase
- [ ] Executar schema SQL
- [ ] Configurar variáveis de ambiente
- [ ] Testar conexão com Supabase

### **Migração de Dados**
- [ ] Criar script de migração
- [ ] Migrar curso ECG principal
- [ ] Migrar todos os módulos (1-20)
- [ ] Migrar todas as aulas
- [ ] Migrar todos os questionários
- [ ] Migrar perguntas e respostas
- [ ] Validar integridade dos dados

### **Implementação dos Serviços**
- [ ] Implementar DatabaseCourseService
- [ ] Implementar DatabaseProgressService
- [ ] Criar testes unitários
- [ ] Implementar error handling
- [ ] Adicionar logging

### **Atualização dos Componentes**
- [ ] Atualizar CourseSidebar para usar courseService
- [ ] Atualizar CourseHeader para usar courseService
- [ ] Atualizar LessonContent para usar courseService
- [ ] Atualizar QuizContainer para usar progressService
- [ ] Implementar loading states
- [ ] Implementar error boundaries

### **Testes e Validação**
- [ ] Testar funcionalidade completa
- [ ] Testar progresso do usuário
- [ ] Testar questionários
- [ ] Testar performance
- [ ] Testar em diferentes dispositivos
- [ ] Validar dados migrados

### **Deploy**
- [ ] Configurar variáveis no Vercel
- [ ] Deploy para staging
- [ ] Testes finais
- [ ] Deploy para produção
- [ ] Monitorar logs e métricas

## 🛡️ Segurança e Políticas

### **Row Level Security (RLS)**
- ✅ Conteúdo público: Cursos, módulos, aulas visíveis para todos
- ✅ Dados pessoais: Progresso e tentativas apenas para o usuário
- ✅ Admin: Políticas separadas para administradores
- ✅ Analytics: Leitura pública de estatísticas agregadas

### **Autenticação**
- Integração com Supabase Auth existente
- Progresso vinculado ao `auth.uid()`
- Proteção contra acesso não autorizado

## 📊 Benefícios Esperados

### **Performance**
- ⚡ Bundle JS 60-80% menor
- ⚡ Carregamento inicial mais rápido
- ⚡ Cache otimizado no Supabase

### **Funcionalidades**
- 📈 Progresso real do usuário
- 📊 Analytics detalhadas
- 🔄 Sincronização entre dispositivos
- 🎯 Recomendações personalizadas

### **Escalabilidade**
- 🚀 Suporte a múltiplos cursos
- 👥 Suporte a milhares de usuários
- 💾 Armazenamento ilimitado
- 🔧 Administração via interface

## 🚨 Riscos e Mitigação

### **Riscos Identificados**
1. **Perda de dados**: Backup completo antes da migração
2. **Downtime**: Migração em ambiente de staging primeiro
3. **Performance**: Índices otimizados e cache implementado
4. **Compatibilidade**: Testes extensivos em diferentes cenários

### **Plano de Rollback**
1. Alterar `NEXT_PUBLIC_USE_DATABASE=false`
2. Reverter para dados estáticos
3. Investigar e corrigir problemas
4. Nova tentativa de migração

## 📅 Cronograma Estimado

| Fase | Duração | Responsável |
|------|---------|-------------|
| Preparação | 1-2 horas | Dev |
| Migração de Dados | 2-3 horas | Dev |
| Implementação Serviços | 4-6 horas | Dev |
| Testes | 2-3 horas | Dev |
| Deploy | 1 hora | Dev |
| **Total** | **10-15 horas** | |

## 📞 Suporte

Para questões sobre a migração:
1. Consultar este documento
2. Verificar logs do Supabase
3. Revisar políticas RLS
4. Testar em ambiente local primeiro

---

**⚠️ IMPORTANTE**: Este plano deve ser executado **antes** do deploy para produção no Vercel. Durante desenvolvimento, manter dados estáticos para agilidade.