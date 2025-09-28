# 📖 PADRÃO OBRIGATÓRIO - IMPLEMENTAÇÃO DE TRADUÇÕES

## 🎯 **REGRA FUNDAMENTAL**
**TODA NOVA PÁGINA DEVE IMPLEMENTAR TRADUÇÃO PARA 3 IDIOMAS**

### 🌐 Idiomas Obrigatórios:
- 🇧🇷 **Português (Brasil)** - `pt` (padrão)
- 🇺🇸 **Inglês (EUA)** - `en`
- 🇪🇸 **Espanhol (América Latina)** - `es`

---

## 🚨 **REGRAS CRÍTICAS - NUNCA VIOLE**
1. ❌ **NÃO alterar estrutura do código**
2. ❌ **NÃO alterar layout ou cores**
3. ❌ **NÃO alterar componentes existentes**
4. ✅ **APENAS traduzir textos hardcoded**
5. ✅ **Manter exatamente a mesma funcionalidade**

---

## 📋 **CHECKLIST OBRIGATÓRIO - TODA PÁGINA**

### ✅ **Passo 1: Preparar a Página**
```typescript
// 1. Importar useLanguage no topo do arquivo
import { useLanguage } from '@/hooks/useLanguage'

// 2. Usar o hook dentro do componente
export default function MinhaPagePage() {
  const { t } = useLanguage()
  // resto do código...
}
```

### ✅ **Passo 2: Identificar Textos**
- Procurar **TODOS** os textos hardcoded na página
- Marcar strings em português que aparecem na UI
- **IGNORAR**: logs, console.log, comentários, nomes de variáveis

### ✅ **Passo 3: Adicionar Traduções em translations.ts**
```typescript
// Adicionar novas chaves no arquivo src/lib/translations.ts
export const translations = {
  // ... outras traduções existentes
  minhaPage: {
    titulo: {
      pt: 'Título da Minha Página',
      en: 'My Page Title',
      es: 'Título de Mi Página'
    },
    descricao: {
      pt: 'Descrição em português',
      en: 'Description in English',
      es: 'Descripción en español'
    }
  }
}
```

### ✅ **Passo 4: Implementar na Página**
```typescript
// ANTES (hardcoded):
<h1>Título da Minha Página</h1>
<p>Descrição em português</p>

// DEPOIS (traduzido):
<h1>{t('minhaPage.titulo')}</h1>
<p>{t('minhaPage.descricao')}</p>
```

### ✅ **Passo 5: Seguir Diretrizes Médicas**
**Usar terminologia médica correta conforme tradutor.md:**
- **Brasil**: paracetamol, prontuário, UTI
- **EUA**: acetaminophen, medical record, ICU
- **LATAM**: paracetamol, historia clínica, UCI

---

## 🧪 **TESTE OBRIGATÓRIO**

### ✅ **Validação Manual**
1. Abrir página no navegador
2. Testar todos os 3 idiomas no seletor
3. Verificar se todos os textos mudam
4. Confirmar que layout permanece igual
5. Verificar funcionamento completo

### ✅ **Teste com Playwright**
```bash
# Testar automaticamente
npm run dev -- -p 3050
# Usar Playwright MCP para validar todos idiomas
```

---

## 📁 **ESTRUTURA DE ARQUIVOS**

### ✅ **Arquivos Core (NÃO ALTERAR)**
```
src/
├── lib/
│   └── translations.ts        # ➕ ADICIONAR traduções aqui
├── hooks/
│   └── useLanguage.tsx        # ✅ JÁ IMPLEMENTADO
└── components/
    └── LanguageSelector.tsx   # ✅ JÁ IMPLEMENTADO
```

### ✅ **Páginas (APLICAR PADRÃO)**
```
src/app/
├── page.tsx                   # ✅ JÁ TRADUZIDO
├── auth/
│   ├── login/page.tsx        # 🔄 APLICAR PADRÃO
│   └── register/page.tsx     # 🔄 APLICAR PADRÃO
├── dashboard/page.tsx         # 🔄 APLICAR PADRÃO
├── cursos/page.tsx           # 🔄 APLICAR PADRÃO
└── ... todas outras páginas  # 🔄 APLICAR PADRÃO
```

---

## 🎯 **EXEMPLO COMPLETO**

### **ANTES** (página sem tradução):
```typescript
export default function ExemploPage() {
  return (
    <div>
      <h1>Meus Cursos</h1>
      <p>Selecione um curso para começar</p>
      <button>Iniciar</button>
    </div>
  )
}
```

### **DEPOIS** (página traduzida):
```typescript
import { useLanguage } from '@/hooks/useLanguage'

export default function ExemploPage() {
  const { t } = useLanguage()

  return (
    <div>
      <h1>{t('cursos.titulo')}</h1>
      <p>{t('cursos.descricao')}</p>
      <button>{t('cursos.botaoIniciar')}</button>
    </div>
  )
}
```

### **translations.ts** (adicionado):
```typescript
export const translations = {
  // ... outras traduções
  cursos: {
    titulo: {
      pt: 'Meus Cursos',
      en: 'My Courses',
      es: 'Mis Cursos'
    },
    descricao: {
      pt: 'Selecione um curso para começar',
      en: 'Select a course to start',
      es: 'Selecciona un curso para comenzar'
    },
    botaoIniciar: {
      pt: 'Iniciar',
      en: 'Start',
      es: 'Iniciar'
    }
  }
}
```

---

## ⚡ **COMANDOS RÁPIDOS**

```bash
# 1. Iniciar desenvolvimento
npm run dev -- -p 3050

# 2. Testar tradução
# Abrir http://localhost:3050
# Testar seletor de idioma no cabeçalho

# 3. Validar funcionamento
# Usar Playwright MCP para testes automatizados
```

---

## 🚨 **AVISOS CRÍTICOS**

### ❌ **NUNCA FAZER**
- Alterar cores (#1FB98A, #6C4FE6)
- Alterar estrutura HTML/CSS
- Remover funcionalidades existentes
- Alterar imports de componentes
- Modificar layout responsivo

### ✅ **SEMPRE FAZER**
- Apenas trocar strings hardcoded por `t()`
- Manter exata funcionalidade
- Testar em todos os 3 idiomas
- Seguir terminologia médica do tradutor.md
- Atualizar summary.md após completar

---

## 📝 **DOCUMENTAÇÃO RELACIONADA**
- `/tradutor.md` - Diretrizes de tradução médica
- `/src/lib/translations.ts` - Todas as traduções
- `/summary.md` - Status do projeto
- `/CLAUDE.md` - Comandos de desenvolvimento

---

**✅ ESTE PADRÃO É OBRIGATÓRIO PARA TODA NOVA PÁGINA**
**🎯 RESULTADO: Sistema consistente de tradução em todo o projeto**