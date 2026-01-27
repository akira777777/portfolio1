# 📚 React + Gemini Portfolio - Best Practices Guide

```typescript
// ✅ Используйте useCallback для обработчиков
const handleClick = useCallback((id: string) => {
  updateData(id);
}, []);

// ❌ Избегайте инлайн функций
<button onClick={() => updateData(id)} /> // создает новую функцию каждый render
```

- React 19 + TypeScript (strict mode)
- Vite (быстрая разработка и build)
- Tailwind CSS + Framer Motion
- Gemini API (Brand generation, Image processing)
- Three.js (3D визуализация)

---

## 🏗️ Архитектура и паттерны

### Структура файлов

```text
src/
├── App.tsx                 # Главный компонент с маршрутизацией
├── main.tsx               # Entry point с инициализацией
├── components/
│   ├── sections/          # Ленивые загруженные секции
│   ├── ui/               # Переиспользуемые примитивы
│   └── three/            # Three.js компоненты
├── hooks/                # Кастомные React хуки
├── utils/                # Утилиты и helpers
├── styles/               # Tailwind + CSS
└── types.ts              # TypeScript типы
services/
└── geminiService.ts      # API интеграция
```

### Компонентные паттерны

#### 1. **Мемоизированные функциональные компоненты**

```typescript
// ✅ Правильно
const ComponentContent: React.FC<Props> = ({ data }) => {
  // ...
};
export const Component = memo(ComponentContent);

// ❌ Неправильно
export const Component = React.FC<Props> = ({ data }) => {
  // ...
};
```

#### 2. **Оптимизированные обработчики**

```typescript
// ✅ Используйте useCallback для обработчиков
const handleClick = useCallback((id: string) => {
  updateData(id);
}, []);

// ❌ Избегайте инлайн функций
<button onClick={() => updateData(id)} /> // создает новую функцию каждый render
```

#### 3. **Кэширование вычислений**

```typescript
// ✅ Используйте useMemo для дорогих вычислений
const displayItems = useMemo(() => {
  return items.filter(item => item.visible).sort();
}, [items]);

// ❌ Пересчитывайте на каждом render
const displayItems = items.filter(item => item.visible).sort();
```

---

## 🔄 State Management

### Правила управления состоянием

1. **Используйте локальное состояние по умолчанию**

```typescript
const [count, setCount] = useState(0);
```

1. **Поднимайте состояние только когда необходимо**

```typescript
// ✅ Хорошо: состояние в компоненте, где оно используется
function Parent() {
  const [activeTab, setActiveTab] = useState('portfolio');
  return <TabContent tab={activeTab} onChange={setActiveTab} />;
}

// ❌ Плохо: поднято без причины
function GrandParent() {
  const [activeTab, setActiveTab] = useState('portfolio');
  return <Parent tab={activeTab} onChange={setActiveTab} />;
}
```

1. **useRef для часто меняющихся значений, которые не должны перерисовывать**

```typescript
// ✅ Правильно: не вызывает re-render при изменении scroll position
const scrollPositions = useRef<Record<string, number>>({});

scrollPositions.current[tabId] = window.scrollY;
```

---

## 🚀 Gemini API Integration

### GeminiService - Статический класс

**Никогда не инстанцируйте** - используйте статические методы:

```typescript
// ✅ Правильно
const result = await GeminiService.generateBrandBible(mission);

// ❌ Неправильно
const service = new GeminiService();
const result = await service.generateBrandBible(mission);
```

### Обработка ошибок и Retry логика

Все методы автоматически реализуют:

- **Экспоненциальный backoff:** 1s → 2s → 4s (макс 10s)
- **Поддержка 429 (rate limit), 500, 503 ошибок**
- **Валидация входных данных**
- **Детальное логирование**

```typescript
try {
  const brandBible = await GeminiService.generateBrandBible(mission);
  // Автоматический retry при ошибках
} catch (error) {
  // Логируется через console.error с timestamp
  console.error('Failed after 3 retries');
}
```

### Примеры использования

#### Brand Generation

```typescript
const brandBible = await GeminiService.generateBrandBible(
  "Build an innovative AI scheduling assistant for small businesses"
);

console.log(brandBible.name);              // Generated brand name
console.log(brandBible.palette);           // Color scheme
console.log(brandBible.typography);        // Font recommendations
console.log(brandBible.primaryLogoPrompt); // Logo generation prompt
```

#### Image Analysis

```typescript
const analysis = await GeminiService.analyzeVision(base64Image);
console.log(analysis.mission);   // Extracted mission statement
console.log(analysis.keywords);  // Aesthetic keywords
```

#### Image Generation

```typescript
const imageUrl = await GeminiService.generateBrandImage(
  "Minimalist tech logo",
  '1K',
  'Bauhaus style',
  '1:1'
);
```

#### Chat with Search

```typescript
const response = await GeminiService.chat(
  "What are the latest branding trends?",
  [] // conversation history
);
// Включает Google Search для актуальной информации
```

---

## 📱 iOS-специфичные оптимизации

### Safe Area Handling

```typescript
// ✅ Используйте Tailwind utilities для safe areas
<div className="pt-safe pb-safe px-safe">
  Content with safe area insets
</div>

// ✅ Используйте CSS переменные
.container {
  padding-top: env(safe-area-inset-top);
}
```

### Device Detection

```typescript
import { isIOS, isiPhone, isiPad, getIOSVersion } from './utils/ios';

if (isIOS()) {
  // iOS-specific code
  if (isiPhone()) {
    // iPhone optimization
  }
  
  const version = getIOSVersion();
  if (version && version >= 15) {
    // iOS 15+ features
  }
}
```

### Viewport Units

```tailwind
/* ✅ Правильно для iOS */
.container {
  height: screen-ios;  /* 100vh */
  height: screen-dynamic;  /* 100dvh - более надежно */
}
```

---

## ♿ Accessibility (a11y) Standards

### Обязательные ARIA атрибуты

1. **Кнопки и интерактивные элементы**

```typescript
<button
  aria-label="Close modal"
  aria-pressed={isPressed}
  aria-disabled={isDisabled}
/>
```

1. **Навигация**

```typescript
<nav aria-label="Main navigation">
  <a href="#" aria-current="page">Home</a>
  <a href="#about">About</a>
</nav>
```

1. **Списки**

```typescript
<div role="list">
  {items.map(item => (
    <div key={item.id} role="listitem">
      {item.name}
    </div>
  ))}
</div>
```

1. **Carousel**

```typescript
<button aria-label="Go to next slide" />
<div aria-current="true">Current indicator</div>
```

### Keyboard Navigation

```typescript
// ✅ Поддержите Enter и Space для кнопок
onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    handleClick();
  }
}}
```

### Image Alt Text

```typescript
// ✅ Описательный alt text
<img 
  src="project.jpg" 
  alt="E-commerce platform dashboard showing real-time inventory management"
/>

// ❌ Избегайте
<img src="project.jpg" alt="screenshot" />
```

### Focus Management

```typescript
// ✅ Используйте focus-within для отзыва
<div className="focus-within:ring-2 focus-within:ring-blue-500">
  {/* Дети компонента */}
</div>
```

---

## 🎨 Styling with Tailwind

### Правила

1. **Mobile-first approach**

```typescript
// ✅ Правильно: базовые стили для мобильного
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// ❌ Неправильно: начиная с desktop
<div className="text-lg md:text-base sm:text-sm">
  Confusing order
</div>
```

1. **Используйте CSS переменные для consistent spacing**

```tailwind
/* Define once */
@layer components {
  .btn-ios {
    @apply px-4 py-2 rounded-lg transition-all min-h-[44px];
  }
}
```

1. **Избегайте hardcoded colors**

```typescript
// ✅ Правильно: используйте semantic классы
<div className="bg-slate-900 text-white">
  Dark background with semantic naming
</div>

// ❌ Неправильно: magic numbers
<div style={{ backgroundColor: '#1e293b' }}>
  Hardcoded color - harder to maintain
</div>
```

---

## 🧪 Testing Checklist

### Перед деплоем проверьте

- [ ] **TypeScript**: `npm run build` - 0 ошибок
- [ ] **Lint**: `npm run lint` - 0 нарушений
- [ ] **Browser**: Chrome, Safari, Firefox
- [ ] **Mobile**: iPhone, iPad, Android (если доступно)
- [ ] **Accessibility**: Tab navigation, ARIA labels
- [ ] **Performance**: Lighthouse score > 80
- [ ] **API**: Gemini API calls работают
- [ ] **Network**: Tested на медленной сети

### Development Commands

```bash
npm run dev          # Vite dev server на 3001
npm run build        # Production build
npm run preview      # Тест production build
npm run lint         # ESLint проверка
npm run lint:fix     # Автоматическое исправление
npm run type-check   # TypeScript проверка
npm run build:analyze # Bundle size анализ
```

---

## 🚨 Common Pitfalls to Avoid

### 1. ❌ API Key Issues

```typescript
// ❌ НЕПРАВИЛЬНО: не будет работать
process.env.API_KEY

// ✅ ПРАВИЛЬНО: работает с fallback
process.env.GEMINI_API_KEY || process.env.API_KEY
```

### 2. ❌ Nested Buttons (Hydration Errors)

```typescript
// ❌ НЕПРАВИЛЬНО
<button>
  <Card>
    <button>Click</button>  {/* Nested button! */}
  </Card>
</button>

// ✅ ПРАВИЛЬНО
<button>
  <Card />  {/* Card is a div, not a button */}
</button>
```

### 3. ❌ Missing Dependencies in useEffect

```typescript
// ❌ НЕПРАВИЛЬНО: missing dependencies
useEffect(() => {
  handleNavClick(activeNav);
}, []); // activeNav missing!

// ✅ ПРАВИЛЬНО
useEffect(() => {
  handleNavClick(activeNav);
}, [activeNav]); // Include all dependencies
```

### 4. ❌ Not Memoizing in Lists

```typescript
// ❌ НЕПРАВИЛЬНО: re-renders на каждый parent render
{items.map(item => (
  <ExpensiveComponent key={item.id} {...item} />
))}

// ✅ ПРАВИЛЬНО
{items.map(item => (
  <MemoExpensiveComponent key={item.id} {...item} />
))}
```

### 5. ❌ Async setState Issues

```typescript
// ❌ НЕПРАВИЛЬНО: async setState после unmount
useEffect(() => {
  fetchData().then(data => setState(data)); // Может вызвать error
}, []);

// ✅ ПРАВИЛЬНО: cleanup
useEffect(() => {
  let isMounted = true;
  
  fetchData().then(data => {
    if (isMounted) setState(data);
  });
  
  return () => { isMounted = false; };
}, []);
```

---

## 📊 Performance Budgets

### Target Metrics

```text
Page Load: < 3 seconds
First Contentful Paint (FCP): < 1.5 seconds
Largest Contentful Paint (LCP): < 2.5 seconds
Cumulative Layout Shift (CLS): < 0.1
Time to Interactive (TTI): < 5 seconds
Bundle Size: < 500 KB (all chunks combined)
```

### Component Render Time

```text
Fast: < 16ms (60 fps)
Acceptable: 16-100ms
Slow: > 100ms (needs optimization)
```

### API Response Time

```text
Excellent: < 200ms
Good: 200-500ms
Acceptable: 500-1000ms
Slow: > 1000ms (consider caching)
```

---

## 🔐 Security Best Practices

### API Key Management

```typescript
// ✅ ПРАВИЛЬНО: используйте environment variables
const apiKey = process.env.GEMINI_API_KEY;

// ❌ НЕПРАВИЛЬНО: hardcode API key
const apiKey = 'sk-...'; // EXPOSED!
```

### Input Validation

```typescript
// ✅ ВСЕГДА валидируйте входные данные перед API calls
GeminiService.generateBrandBible(mission); // Автоматическая валидация

// ❌ НИКОГДА не доверяйте user input
const unsafePrompt = userInput; // Может быть injection
```

### Error Messages

```typescript
// ✅ ПРАВИЛЬНО: generic error messages
console.error('Failed to load data. Please try again.');

// ❌ НЕПРАВИЛЬНО: expose sensitive info
console.error('API key invalid: sk-...');
```

---

## 📚 Further Reading

- [React Docs - Performance Optimization](https://react.dev/reference/react/memo)
- [Tailwind CSS - Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Framer Motion - Animations](https://www.framer.com/motion/)
- [Web Accessibility - WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Gemini API Docs](https://ai.google.dev/)

---

**Last Updated:** January 27, 2026  
**Version:** 1.0  
**Status:** ✅ Production Ready
