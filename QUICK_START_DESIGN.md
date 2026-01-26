# 🚀 Figma + Google AI Studio: Быстрый Старт

## 5-Минутный гайд для девелопера

### Сценарий 1: У вас уже есть Figma дизайн

```bash
# 1. Откройте Figma → нажмите "Dev" (вверху справа)
# 2. Выберите компонент
# 3. Копируйте CSS из Inspect панели
# 4. Используйте в Tailwind классах

# Пример:
# Figma показывает: background-color: #3b82f6, border-radius: 12px
# В вашем коде: className="bg-blue-500 rounded-[12px]"
```

### Сценарий 2: Нужен код для нового компонента

**Используйте эту команду для быстрой генерации:**

```bash
cat > generate-component.sh << 'EOF'
#!/bin/bash

# Фактически это просто гайд - вручную перейти сюда:
# 1. https://aistudio.google.com
# 2. Залогиниться с Google аккаунтом
# 3. Создать новый проект
# 4. Вставить этот промпт:

PROMPT='Create a React TypeScript component for a mobile app (iOS optimized).
Component: '"$1"'
Requirements:
- 44px min touch targets for iOS
- Tailwind CSS styling
- Full TypeScript types
- Accessible (ARIA labels)
- Responsive design

Return only code, no explanation.'

echo "Скопируйте этот промпт в Google AI Studio:"
echo "$PROMPT"
EOF

chmod +x generate-component.sh
./generate-component.sh "Button"
```

### Сценарий 3: Анализ скриншота из Figma

```javascript
// src/quick-ai-tools.ts
// Для анализа скриншота используйте Vision API

import fetch from 'node-fetch'
import fs from 'fs'

async function analyzeDesignImage(imagePath: string) {
  const imageData = fs.readFileSync(imagePath)
  const base64 = imageData.toString('base64')
  
  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GOOGLE_AI_KEY
    },
    body: JSON.stringify({
      contents: [{
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: base64
            }
          },
          {
            text: 'Extract colors, typography, spacing and sizing. Return as JSON.'
          }
        ]
      }]
    })
  })
  
  const data = await response.json()
  console.log(data.candidates[0].content.parts[0].text)
}

// Использование:
// analyzeDesignImage('./my-design.png')
```

---

## Самые полезные промпты для Google AI Studio

### Промпт #1: Генерация компонента из описания
```
I'm building a mobile portfolio app with React + TypeScript + Tailwind.
Create a [COMPONENT_NAME] component with:
- Props: [LIST_PROPS]
- Styling: [DESCRIPTION]
- iOS optimization (44px touch targets, safe area)

Return TypeScript + JSDoc + no explanations, only code.
```

### Промпт #2: Рефакторинг существующего кода
```
Review this component for iOS optimization:

[YOUR_CODE]

Improve:
1. Touch target sizes (min 44px)
2. Safe area handling
3. TypeScript types
4. Performance (memoization, lazy loading)
5. Accessibility (ARIA, semantic HTML)

Return improved code.
```

### Промпт #3: Генерация типов из Figma дизайна
```
I have a design system in Figma with:
- Colors: [LIST_COLORS]
- Typography: [LIST_FONTS]
- Spacing: [LIST_SIZES]

Create TypeScript types and constants for these tokens.
Export as design-tokens.ts file.
```

### Промпт #4: Анализ производительности
```
My React app loads slowly on iPhone. Components:
[LIST_COMPONENTS]

Bundle size should be < 200KB (gzipped).
Give specific optimizations for iOS:
1. Code splitting strategy
2. Lazy loading approach
3. Image optimization
4. CSS critical path

Provide detailed recommendations.
```

---

## Чеклист: "Я полностью настроил интеграцию"

- [ ] **Google Account** - Создан или используется существующий
- [ ] **Google AI API Key** - Получен на https://aistudio.google.com
  ```bash
  # Добавить в .env:
  REACT_APP_GOOGLE_AI_KEY=your_api_key_here
  ```

- [ ] **Figma плагины** - Установлены:
  - [ ] Figma to Code
  - [ ] Design Tokens
  - [ ] Component Assistant

- [ ] **Design tokens файл** - Создан:
  ```bash
  # src/styles/design-tokens.ts должен существовать
  # с вашими цветами, типографикой, размерами
  ```

- [ ] **Tailwind config** - Обновлен с токенами:
  ```javascript
  // tailwind.config.js содержит designTokens
  theme: {
    extend: {
      colors: designTokens.colors,
      // ...
    }
  }
  ```

- [ ] **Пример компонента** - Создан на основе AI генерации:
  ```bash
  # src/components/ui/ должны быть примеры компонентов
  ls src/components/ui/
  # Button.tsx, Card.tsx, etc.
  ```

- [ ] **Документация** - Добавлены комментарии:
  ```typescript
  /**
   * Компонент кнопки, оптимизированный для iOS
   * @param variant - primary | secondary | outline
   * @param size - sm | md | lg (min 44px высота)
   */
  ```

---

## Команды для быстрого доступа

```bash
# Сгенерировать компонент (интерактивно)
npm run generate-component

# Анализировать bundle size
npm run build:analyze

# Проверить производительность
npm run performance:check

# Синхронизировать Figma токены (если настроено)
npm run sync-figma

# Тестировать на iOS (сборка и preview)
npm run ios-test
```

---

## Примеры готовых промптов (скопируй-вставь)

### Промпт для кнопки
```
Create a Button component for iOS app using React + TypeScript + Tailwind CSS.

Requirements:
- Props: variant ('primary' | 'secondary' | 'outline'), size ('sm' | 'md' | 'lg')
- Min height: 44px (iOS touch target requirement)
- Smooth transitions on hover/active
- Disabled state support
- Full JSDoc documentation
- Proper TypeScript types

Design System Colors:
- Primary: #3b82f6
- Secondary: #8b5cf6

Return ONLY the code component with proper exports. No explanations.
```

### Промпт для анализа производительности
```
Analyze this React + Three.js portfolio app for iOS performance issues:

App Structure:
- React 18.3.1
- Three.js with @react-three/fiber
- Vite 5.4.21 bundler
- Current bundle size: 164KB (gzipped)
- Target: < 100KB

Heavy components:
- 3D Hero scene with 2 icosahedron meshes
- Framer Motion animations
- Dynamic viewport handling

Provide specific optimizations:
1. Three.js specific improvements
2. Animation optimization for iPhone
3. Code splitting strategy
4. CSS optimization
5. Critical CSS inlining

Give code examples for each recommendation.
```

### Промпт для типизации
```
Create comprehensive TypeScript types for an iOS-optimized portfolio app:

Components needed:
- Button (3 variants, 3 sizes)
- Card (for projects)
- Hero section (with 3D scene)
- Navigation
- Input field

Include:
- Props interfaces
- Event handler types
- Style configuration types
- Design token types

Create a types.ts file with all interfaces and enums.
```

---

## Как получить максимум от AI

### ✅ Делайте так:
```
✓ Описывайте контекст (iOS, производительность, requirements)
✓ Включайте существующий код для рефакторинга
✓ Указывайте версии библиотек (React 18, Vite 5)
✓ Просите TypeScript с полной типизацией
✓ Требуйте документацию (JSDoc, комментарии)
✓ Просите примеры использования
```

### ❌ Избегайте:
```
✗ Просто "создай кнопку" без деталей
✗ Запрашивать очень сложные компоненты (требуют доработки)
✗ Ожидать идеального кода без проверки
✗ Использовать AI код в production без тестирования
✗ Игнорировать специфические требования iOS
```

---

## Интеграция в CI/CD

### GitHub Actions: Автосинхронизация Figma → Код

```yaml
# .github/workflows/figma-weekly-sync.yml
name: Weekly Figma Sync

on:
  schedule:
    - cron: '0 9 * * 1' # Понедельник 9:00

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Fetch and update design tokens
        env:
          FIGMA_TOKEN: ${{ secrets.FIGMA_TOKEN }}
          FIGMA_FILE_ID: ${{ secrets.FIGMA_FILE_ID }}
        run: |
          node scripts/sync-figma-tokens.js
      
      - name: Create PR if changes
        uses: peter-evans/create-pull-request@v4
        with:
          commit-message: 'chore: update design tokens from Figma'
          title: 'chore: sync Figma tokens'
```

---

## Ссылки и ресурсы

- **Google AI Studio**: https://aistudio.google.com
- **Figma Dev Mode**: https://help.figma.com/articles/7386550
- **Design Tokens**: https://github.com/CSSTools/design-tokens
- **iOS Human Interface Guidelines**: https://developer.apple.com/design/human-interface-guidelines/ios

---

## Вопросы? Используйте эти промпты в AI Studio:

1. "How to optimize React + Three.js app for iOS Safari?"
2. "Best practices for design system tokens in React + Tailwind?"
3. "How to generate TypeScript types from Figma?"
4. "Performance tips for 3D animations on mobile?"

Просто скопируйте вопрос → вставьте в Google AI Studio → получите детальный ответ!
