# 🎨 WOW Portfolio — 3D Web Developer Portfolio

**Современное, высокопроизводительное портфолио с 3D анимациями, оптимизировано для iOS и мобильных устройств.**

## ✨ Особенности

### 🎯 Дизайн & UX
- **Премиум визуальный стиль** с градиентами, тенями и анимациями
- **Интерактивные компоненты** с Framer Motion
- **Адаптивный дизайн** для всех размеров экранов
- **Тёмный режим** с автоопределением предпочтений системы

### 🎬 3D & Анимации
- **React Three Fiber + Three.js** для интерактивной 3D сцены
- **Интерактивное освещение** с отслеживанием мыши
- **Плавные переходы** между секциями
- **Scroll-triggered анимации** для элементов

### 📱 iOS Оптимизация
- **Safe Area** поддержка для iPhone X+
- **AdaptiveDpr** для мобильных GPU (ограничение DPR ≤ 1.5)
- **frameloop="demand"** для сохранения батареи
- **Touch-оптимизированные** компоненты (минимум 44px)
- **Haptic feedback** поддержка

### ⚡ Производительность
- **Ленивая загрузка** компонентов (3D Hero отделён от основного бандла)
- **Code splitting** для меньшего стартового бандла (~9 KB основной)
- **Service Worker** для офлайн работы и PWA
- **CSS оптимизация** и минификация
- **Image optimization** с поддержкой modern форматов

### 🚀 PWA Ready
- **Установка как приложение** на iOS/Android
- **Офлайн режим** с Workbox кэшированием
- **Fast loading** благодаря оптимизациям

## 🛠 Технологии

```json
{
  "frontend": [
    "React 18.3.1",
    "TypeScript 5.7.4",
    "Tailwind CSS 3.4.16",
    "Framer Motion 12.29.0"
  ],
  "3d": [
    "Three.js 0.182.0",
    "React Three Fiber 8.15.12",
    "Drei 9.x"
  ],
  "build": [
    "Vite 5.4.21",
    "Vite PWA Plugin 0.20.5",
    "PostCSS + Autoprefixer"
  ],
  "tools": [
    "ESLint 9.39.2",
    "Prettier 3.8.1"
  ]
}
```

## 📦 Установка

```bash
# Клонировать репозиторий
git clone <repo-url>
cd portfolio

# Установить зависимости
npm install --legacy-peer-deps

# Запустить dev сервер
npm run dev

# Собрать production версию
npm run build

# Предпросмотр production сборки
npm run preview
```

## 🎮 Использование

### Структура папок
```
src/
├── components/
│   ├── ui/                 # UI компоненты (Button, Card, Badge, etc.)
│   ├── sections/           # Секции страницы (Projects, About, Skills, Contact)
│   └── three/              # 3D компоненты (Canvas3D, HeroScene)
├── styles/
│   ├── index.css          # Глобальные стили
│   ├── ios.css            # iOS-специфичные стили
│   └── animations.css     # Анимации и эффекты
├── utils/
│   └── ios.ts             # iOS утилиты и детекция
├── App.tsx                # Главный компонент с навигацией
└── main.tsx               # Точка входа
```

### Главные компоненты

#### Hero Section
```tsx
<Hero /> 
// 3D сцена + оверлей контент с CTA кнопками
```

#### Projects Section
```tsx
<ProjectCard 
  title="Project Name"
  description="Description"
  tags={['React', 'Three.js']}
  gradient="bg-gradient-to-br from-blue-500 to-cyan-400"
/>
```

#### Skills Section
```tsx
<Badge label="React" variant="info" />
<Badge label="TypeScript" variant="success" />
```

## 🎨 Кастомизация

### Изменить цвета
Отредактируйте [tailwind.config.js](tailwind.config.js):
```js
colors: {
  'accent-primary': '#3b82f6',    // Основной цвет
  'accent-secondary': '#8b5cf6',  // Вторичный цвет
}
```

### Изменить 3D модель
1. Добавьте GLTF/GLB модель в `src/assets/models/`
2. Обновите [src/components/three/HeroScene.tsx](src/components/three/HeroScene.tsx):
```tsx
import { useGLTF } from '@react-three/drei'

function Model() {
  const { scene } = useGLTF('/assets/models/hero.glb')
  return <primitive object={scene} />
}
```

### Добавить контактные данные
Отредактируйте [src/components/sections/ContactSection.tsx](src/components/sections/ContactSection.tsx):
```tsx
{ label: 'Email', value: 'your@email.com', icon: '📧' }
{ label: 'Telegram', value: '@yourhandle', icon: '✈️' }
```

## 📊 Метрики Производительности

### Bundle Size
```
Главный бандл:        ~9 KB (gzipped)
3D компоненты:      ~246 KB (gzipped)
Animations/Vendor:  ~42 + 43 KB (gzipped)
Всего с PWA:       ~1.2 MB (precache)
```

### Performance
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 3s
- **Time to Interactive**: < 4s
- **Core Web Vitals**: ✅ Pass

### iOS Оптимизация
- **DPR cap**: 1.5 (вместо default 2-3) → 40% экономия GPU
- **frameloop="demand"**: Экономия батареи в покое
- **Low-poly геометрия**: Icosahedron вместо TorusKnot → 3x производительнее

## 🚀 Деплой

### Vercel (рекомендуется)
```bash
npm run deploy
# или вручную через Vercel CLI
```

### Другие платформы
```bash
npm run build
# Загрузить содержимое dist/ на хостинг
```

## 📱 Тестирование на iOS

### Safari Simulator
```bash
# macOS: Xcode → Open Developer Tool → Simulator
# Затем запустить iOS Safari и открыть localhost:3001
```

### Physical Device
```bash
npm run dev
# Найти Network URL (192.168.x.x:3001)
# Открыть на iPhone в Safari
```

### Чек-лист iOS
- ✅ Safe area обработка (iPhone X+)
- ✅ Touch targets ≥ 44px
- ✅ Нет zoom при вводе текста
- ✅ Плавная прокрутка
- ✅ PWA установка работает
- ✅ Offline режим доступен
- ✅ 60 FPS анимации

## 🔧 Команды

```bash
npm run dev              # Dev сервер (hot reload)
npm run build            # Production сборка
npm run preview          # Предпросмотр prod
npm run lint             # ESLint проверка
npm run format           # Prettier форматирование
npm run analyze          # Bundle analyzer
npm run ios-setup        # Проверка iOS готовности
npm run ios-test         # Build + iOS проверка
```

## 📚 Документация

- [iOS Оптимизация](IOS_OPTIMIZATION.md)
- [iOS Testing Checklist](IOS_TESTING_CHECKLIST.md)
- [Полная Проверка iOS](ПОЛНАЯ_ПРОВЕРКА_iOS.md)
- [3D Portfolio Setup](README_3D_PORTFOLIO.md)

## 🤝 Contribution

Улучшения приветствуются! Откройте pull request с описанием изменений.

## 📝 Лицензия

MIT — свободен для личного и коммерческого использования.

## 🔗 Ссылки

- **Live Demo**: https://your-portfolio.vercel.app
- **GitHub**: https://github.com/yourusername/portfolio
- **Portfolio Models**: `src/assets/models/`

---

**Создано с ❤️ для современного веба.**  
Оптимизировано для iOS • Powered by React, Three.js & Tailwind CSS
