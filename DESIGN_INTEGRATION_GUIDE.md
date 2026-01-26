# 🎨 Руководство по Интеграции Дизайна: Figma & Google AI Studio

## Часть 1: Интеграция дизайна из Figma

### 1.1 Экспорт компонентов из Figma

#### Метод 1: Использование плагина Figma Dev Mode (рекомендуется)

**Шаг 1: Активируйте Dev Mode в Figma**
```
1. Откройте Figma проект
2. Нажмите на "Dev" (вверху, справа от Design)
3. Перейдите на вкладку вашего файла
4. Все компоненты будут автоматически проанализированы
```

**Шаг 2: Экспортируйте CSS и компоненты**
```
1. Выделите компонент в Dev Mode
2. На панели справа найдите "Inspect"
3. Скопируйте CSS стили (Ctrl+C при наведении на стиль)
4. Используйте эти стили в вашем проекте
```

#### Метод 2: Использование Figma плагинов

**Установите эти плагины для автоматизации:**

1. **Figma to Code**
   - Автоматически генерирует React/TSX код из компонентов
   - Установка: Search → "Figma to Code" → Install
   - Использование: Select component → Right click → Figma to Code

2. **Component Assistant**
   - Помогает организовать компоненты
   - Генерирует типизированные пропсы

3. **Design Tokens**
   - Синхронизирует цвета, типографику и размеры
   - Экспортирует в JSON для вашего проекта

**Генерация токенов из Figma:**
```json
// Пример design-tokens.json (экспортируется из плагина)
{
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#8b5cf6",
    "ios-blue": "#007AFF",
    "ios-gray": "#A2AAAE"
  },
  "typography": {
    "title1": {
      "fontSize": "34px",
      "fontWeight": "700",
      "lineHeight": "1.2"
    },
    "body": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "1.5"
    }
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px"
  }
}
```

### 1.2 Интеграция стилей в проект

**Шаг 1: Создайте файл с дизайн-токенами**
```bash
# Создайте новый файл
touch src/styles/design-tokens.ts
```

**Шаг 2: Импортируйте токены в Tailwind**
```typescript
// src/styles/design-tokens.ts
export const designTokens = {
  colors: {
    primary: '#3b82f6',
    secondary: '#8b5cf6',
    ios: {
      blue: '#007AFF',
      gray: '#A2AAAE',
      red: '#FF3B30'
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px'
  },
  typography: {
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px'
    },
    fontWeight: {
      light: 300,
      normal: 400,
      semibold: 600,
      bold: 700
    }
  }
}
```

**Шаг 3: Обновите tailwind.config.js**
```javascript
// tailwind.config.js
import { designTokens } from './src/styles/design-tokens'

export default {
  theme: {
    extend: {
      colors: designTokens.colors,
      spacing: designTokens.spacing,
      fontSize: designTokens.typography.fontSize,
      fontWeight: designTokens.typography.fontWeight
    }
  }
}
```

### 1.3 Создание React компонентов из Figma дизайна

**Пример: Кнопка из Figma**

1. **Экспортируйте информацию о кнопке из Figma:**
   - Размеры: 44px min-height (iOS требование)
   - Цвет: primary (#3b82f6)
   - Тень: 0 2px 8px rgba(0,0,0,0.1)
   - Радиус: 12px

2. **Создайте компонент:**
```typescript
// src/components/ui/Button.tsx
import React from 'react'
import { designTokens } from '../../styles/design-tokens'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', ...props }, ref) => {
    const baseStyles = 'min-h-[44px] rounded-[12px] font-semibold transition-all duration-200'
    
    const variantStyles = {
      primary: `bg-[${designTokens.colors.primary}] text-white hover:opacity-90`,
      secondary: `bg-[${designTokens.colors.secondary}] text-white hover:opacity-90`,
      outline: `border-2 border-[${designTokens.colors.primary}] text-[${designTokens.colors.primary}]`
    }

    const sizeStyles = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3 text-base',
      lg: 'px-6 py-4 text-lg'
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
```

### 1.4 Синхронизация обновлений из Figma

**Используйте GitHub Actions для автоматического обновления:**

```yaml
# .github/workflows/figma-sync.yml
name: Sync Figma Design Tokens

on:
  schedule:
    - cron: '0 9 * * 1' # Каждый понедельник в 9:00
  workflow_dispatch:

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Fetch Figma tokens
        env:
          FIGMA_FILE_ID: ${{ secrets.FIGMA_FILE_ID }}
          FIGMA_API_TOKEN: ${{ secrets.FIGMA_API_TOKEN }}
        run: |
          npm install figma-api
          node scripts/fetch-figma-tokens.js
      
      - name: Create Pull Request
        uses: peter-evans/create-pull-request@v4
        with:
          commit-message: 'chore: update design tokens from Figma'
          title: 'chore: sync design tokens'
          branch: figma-sync
```

**Скрипт для получения токенов:**
```javascript
// scripts/fetch-figma-tokens.js
const fetch = require('node-fetch')
const fs = require('fs')

const FIGMA_FILE_ID = process.env.FIGMA_FILE_ID
const FIGMA_API_TOKEN = process.env.FIGMA_API_TOKEN

async function fetchTokens() {
  const response = await fetch(
    `https://api.figma.com/v1/files/${FIGMA_FILE_ID}`,
    {
      headers: { 'X-Figma-Token': FIGMA_API_TOKEN }
    }
  )
  
  const data = await response.json()
  const tokens = extractTokens(data.document)
  
  fs.writeFileSync(
    'src/styles/figma-tokens.json',
    JSON.stringify(tokens, null, 2)
  )
}

function extractTokens(document) {
  // Парсинг структуры Figma для получения цветов, типографики и т.д.
  const tokens = {}
  
  // Это базовый пример, полная реализация зависит от структуры вашего Figma
  return tokens
}

fetchTokens()
```

---

## Часть 2: Интеграция с Google AI Studio (Gemini)

### 2.1 Использование Google AI Studio для генерации кода

#### Шаг 1: Подготовьте скриншот или описание дизайна

```
Опишите вашему AI Studio:
"У меня есть iOS приложение с компонентом кнопки. 
Нужно создать React компонент с:
- Минимальной высотой 44px (iOS requirement)
- Цветом #3b82f6 
- Радиусом 12px
- Поддержкой трех размеров: sm, md, lg
- Типизацией на TypeScript"
```

#### Шаг 2: Используйте Google AI Studio для анализа

**Запрос к Gemini:**
```
Я разрабатываю мобильное приложение портфолио на React + TypeScript + Tailwind CSS.

Требования к проекту:
- iOS оптимизация (safe area, 44px touch targets)
- 3D сцены с Three.js
- Производительность на iPhone (минимизация bundle)
- PWA поддержка

Компоненты которые нужны:
1. Button (primary, secondary, outline вариант)
2. Card (для проектов)
3. Hero секция (с 3D анимацией)
4. Navigation

Генери полный набор типизированных React компонентов с Tailwind стилями,
учитывая iOS ограничения и best practices.

Использованные цвета:
- Primary: #3b82f6
- Secondary: #8b5cf6
- iOS Blue: #007AFF
```

### 2.2 Интеграция Gemini API в проект

**Установите Google AI SDK:**
```bash
npm install @google/generative-ai
```

**Создайте утилиту для AI-генерации дизайнов:**
```typescript
// src/utils/ai-design-generator.ts
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GOOGLE_AI_KEY || '')

export async function generateComponentCode(description: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
  
  const prompt = `
    You are an expert React + TypeScript + Tailwind CSS developer specializing in iOS optimization.
    
    Generate a production-ready React component based on this description:
    ${description}
    
    Requirements:
    1. Use TypeScript with strict typing
    2. Optimize for iOS (44px touch targets, safe-area support)
    3. Use Tailwind CSS for styling
    4. Include accessibility features
    5. Add proper JSDoc comments
    6. Export component with proper display name
    
    Return ONLY the code, no explanations.
  `
  
  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text()
}

export async function analyzeDesignScreenshot(imageBase64: string, description: string): Promise<any> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' })
  
  const prompt = `
    Analyze this design screenshot and extract:
    1. Color palette (primary, secondary, accent colors)
    2. Typography (font sizes, weights, families)
    3. Spacing and sizing patterns
    4. Components and their properties
    5. iOS-specific considerations
    
    Context: ${description}
    
    Return JSON format with extracted design tokens.
  `
  
  const result = await model.generateContent([
    {
      inlineData: {
        data: imageBase64,
        mimeType: 'image/png'
      }
    },
    prompt
  ])
  
  const response = await result.response
  return JSON.parse(response.text())
}
```

**Используйте в компоненте:**
```typescript
// src/components/DesignGenerator.tsx
import { useState } from 'react'
import { generateComponentCode } from '../utils/ai-design-generator'

export function DesignGenerator() {
  const [description, setDescription] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  
  async function handleGenerate() {
    setLoading(true)
    try {
      const generated = await generateComponentCode(description)
      setCode(generated)
    } catch (error) {
      console.error('Generation failed:', error)
    }
    setLoading(false)
  }
  
  return (
    <div className="p-6 space-y-4">
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Опишите компонент который нужно создать..."
        className="w-full p-4 border rounded-lg"
        rows={5}
      />
      
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Генерирую...' : 'Сгенерировать код'}
      </button>
      
      {code && (
        <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-auto">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
```

### 2.3 Best Practices для использования AI в дизайне

#### ✅ Что работает хорошо:

1. **Генерация типовых компонентов**
   - Buttons, inputs, cards
   - Навигация и layouts
   - Simple utility components

2. **Анализ дизайнов**
   - Извлечение цветов и типографики
   - Определение размеров и отступов
   - Рекомендации iOS оптимизации

3. **Рефакторинг кода**
   - Улучшение типизации
   - Оптимизация производительности
   - Добавление accessibility

#### ❌ Ограничения AI:

1. **Сложные интерактивные компоненты**
   - Генерируемый код может не работать идеально
   - Требует ручной доработки и тестирования

2. **Контекст проекта**
   - AI не знает ваше именование стилей
   - Может использовать другие паттерны

3. **Специфические требования**
   - iOS safe area handling
   - Performance optimizations
   - PWA features

**Рекомендация:** Используйте AI как помощник, а не замену, всегда проверяйте и тестируйте сгенерированный код.

### 2.4 Workflow интеграции Figma + AI Studio

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Дизайнер создает компонент в Figma                       │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Экспортируем скриншот + токены из Figma                  │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Загружаем в Google AI Studio для анализа                 │
│    (colors, typography, spacing, iOS requirements)          │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Генерируем React + TypeScript + Tailwind код             │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. Вручную проверяем и тестируем на iOS устройствах         │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. Интегрируем в проект и комитим в GitHub                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Часть 3: Практический пример - Интеграция дизайна кнопки

### Полный цикл: Figma → AI Studio → React код

**Шаг 1: Figma описание**
```
Компонент: Кнопка
Типы: Primary (синяя), Secondary (фиолетовая), Outline
Размеры: Small (36px), Medium (44px), Large (48px)
Радиус: 12px
Тень на Primary: 0 2px 8px rgba(59, 130, 246, 0.3)
Текст: SF Pro Display (iOS системный шрифт)
```

**Шаг 2: Запрос к Gemini**
```
Создай React компонент кнопки с TS типами и Tailwind CSS.

Требования:
- 3 варианта: primary (#3b82f6), secondary (#8b5cf6), outline
- 3 размера: sm (36px), md (44px), lg (48px)
- Минимальный width/height 44px для iOS (сенсорная цель)
- CSS box-shadow для primary
- Accessible, поддерживает disabled state
- Smooth transition на hover
- Полностью типизирована

Возвращай ТОЛЬКО код без объяснений.
```

**Шаг 3: Сгенерированный код**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { 
      variant = 'primary', 
      size = 'md', 
      fullWidth = false,
      className = '',
      ...props 
    },
    ref
  ) => {
    // Tailwind классы на основе variant и size
    return (
      <button
        ref={ref}
        className={`
          rounded-[12px] font-semibold transition-all duration-200
          min-h-[44px] min-w-[44px] // iOS requirement
          ${/* variant styles */}
          ${/* size styles */}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        {...props}
      />
    )
  }
)
```

**Шаг 4: Тестирование на iOS**
```bash
npm run build
npm run preview:build
# Откройте на iPhone через Safari: http://192.168.x.x:4173
```

---

## Быстрый чеклист

- [ ] Установлены плагины Figma (Figma to Code, Design Tokens)
- [ ] Созданы дизайн-токены в `src/styles/design-tokens.ts`
- [ ] Обновлен `tailwind.config.js` с токенами
- [ ] Google AI API ключ добавлен в `.env`
- [ ] Созданы базовые компоненты (Button, Card, etc)
- [ ] Протестировано на реальных iOS устройствах
- [ ] CI/CD настроен для синхронизации Figma
- [ ] Документация обновлена

**Контакты для поддержки Figma Dev:**
- https://help.figma.com/en/articles/7386550-dev-mode

**Документация Google AI Studio:**
- https://ai.google.dev/docs

