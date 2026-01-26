# 🛠️ Руководство по Maintenance Оптимизированного Проекта

## 📋 Содержание
1. [Мониторинг производительности](#мониторинг-производительности)
2. [Регулярное тестирование](#регулярное-тестирование)
3. [Best Practices](#best-practices)
4. [Внесение изменений](#внесение-изменений)
5. [Отладка и решение проблем](#отладка-и-решение-проблем)

---

## 🔍 Мониторинг производительности

### Встроенные инструменты

#### 1. Chrome DevTools Performance
```javascript
// Запустить анализ производительности
Ctrl + Shift + I → Performance tab
// Запишите сессию и проверьте:
- FCP (First Contentful Paint)
- LCP (Largest Contentful Paint)
- CLS (Cumulative Layout Shift)
- TTI (Time to Interactive)
```

#### 2. Lighthouse (встроен в DevTools)
```javascript
// Запустить Lighthouse
F12 → Lighthouse tab
// Проверяет:
- Performance
- Accessibility
- Best Practices
- SEO
- PWA
```

#### 3. Bundle Analyzer
```bash
# Анализ размера бандлов
npm run build:analyze
```

---

## 📱 Регулярное тестирование

### На iOS устройствах

```bash
# 1. Построить производственный billd
npm run build

# 2. Запустить локальный preview
npm run preview:build

# 3. Открыть на iPhone через Safari
# - IP адрес компьютера:4173
# - Проверить производительность
```

### Тестовые сценарии

#### ✅ Основной сценарий (5-10 мин)
```
1. Загрузить на iPhone
2. Проверить Hero раздел - плавная анимация 3D
3. Скролл вниз - проверить плавность
4. Вернуться вверх - "Scroll to top" кнопка работает
5. Открыть Developer Mode и проверить Console - нет ошибок
```

#### ✅ Нагрузочный тест (2-3 мин)
```
1. Быстрый скролл вверх-вниз
2. Нажать несколько кнопок подряд
3. Убедиться нет лагов или freezes
4. Проверить температуру устройства
```

#### ✅ Тест на фоне (1-2 мин)
```
1. Открыть приложение
2. Свернуть (Home button)
3. Откройте другое приложение (30 сек)
4. Вернитесь в портфолио
5. Проверить что все работает нормально (анимации возобновлены)
```

#### ✅ Тест PWA (если установлено)
```
1. Запустить как PWA из home screen
2. Проверить offline функциональность
3. Убедиться что работает в standalone режиме
```

---

## ⚙️ Best Practices

### 1. При добавлении новых компонентов

```typescript
// ✅ ПРАВИЛЬНО - используйте memo для дорогих компонентов
import { memo, useMemo } from 'react'

function MyComponentBody() {
  const expensiveValue = useMemo(() => calculateValue(), [])
  return <div>{expensiveValue}</div>
}

export const MyComponent = memo(MyComponentBody)

// ❌ НЕПРАВИЛЬНО - создание новых объектов каждый render
function MyComponent() {
  const obj = { key: 'value' } // пересоздается каждый раз
  return <div>{obj.key}</div>
}
```

### 2. Анимации на iOS

```typescript
// ✅ ПРАВИЛЬНО - простые анимации
export const Good = () => (
  <motion.div animate={{ opacity: [0, 1] }}>Content</motion.div>
)

// ❌ НЕПРАВИЛЬНО - сложные анимации могут вызвать лаги
export const Bad = () => (
  <motion.div
    animate={{
      x: [0, 100, 0],
      y: [0, 100, 0],
      rotate: [0, 360],
      scale: [1, 2, 1],
    }}
  >
    Content
  </motion.div>
)
```

### 3. Event listeners

```typescript
// ✅ ПРАВИЛЬНО - throttled/debounced обработка
const handleScroll = throttle(() => {
  // heavy computation
}, 100)

window.addEventListener('scroll', handleScroll, { passive: true })

// ❌ НЕПРАВИЛЬНО - вызовет множество re-renders
window.addEventListener('scroll', () => {
  setState(heavy_calculation())
})
```

### 4. 3D сцена

```typescript
// ✅ ПРАВИЛЬНО - адаптивно к устройству
function MyScene() {
  const isLowEnd = isiPhone()
  return (
    <mesh>
      <icosahedronGeometry args={[1, isLowEnd ? 3 : 4]} />
    </mesh>
  )
}

// ❌ НЕПРАВИЛЬНО - перегружает низкопроизводительные устройства
<icosahedronGeometry args={[1, 5]} /> // слишком много полигонов
```

---

## 📝 Внесение изменений

### Рабочий процесс

```bash
# 1. Создать новую branch
git checkout -b feature/my-feature

# 2. Внесите изменения
# (следуйте best practices выше)

# 3. Запустите проверки
npm run type-check
npm run lint:fix
npm run build

# 4. Если все ОК, commit
git add .
git commit -m "feat: add my feature with optimizations"

# 5. Push и создать PR
git push origin feature/my-feature
```

### Checklist перед deployment

- [ ] `npm run type-check` прошел без ошибок
- [ ] `npm run lint` нет замечаний
- [ ] `npm run build` успешно собрал
- [ ] Нет новых warnings в build
- [ ] Протестировано на реальном iOS устройстве
- [ ] Performance metrics не деградировали
- [ ] PWA SW обновлен

---

## 🐛 Отладка и решение проблем

### Проблема: Лаги при скролле на iOS

```typescript
// Решение: Используйте passive listener и throttling
const handleScroll = useCallback(() => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    setScrollProgress(scrolled)
    ticking = false
  })
}, [])

window.addEventListener('scroll', handleScroll, { passive: true })
```

### Проблема: 3D сцена делает устройство горячим

```typescript
// Решение: Уменьшите интенсивность на iOS
const intensity = isIOS() ? 0.4 : 0.8
<pointLight intensity={intensity} />
```

### Проблема: Неправильный viewport на iPhone X/11/12

```typescript
// Используйте встроенное CSS
#root {
  min-height: 100dvh; /* Dynamic viewport height */
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}
```

### Проблема: PWA не обновляется на пользователей

```typescript
// Service Worker автоматически обновляется
// registerType: 'autoUpdate' в vite.config.ts
// Пользователи получат обновление при перезагрузке
```

### Проблема: TypeScript ошибки с R3F

```typescript
// ✅ ПРАВИЛЬНО - явная типизация
<mesh ref={meshRef} castShadow receiveShadow>
  <icosahedronGeometry args={[1.5, 4]} />
  <meshStandardMaterial color="#3b82f6" />
</mesh>

// ❌ НЕПРАВИЛЬНО - использование @ts-ignore
{/* @ts-ignore */}
<mesh {...props}>...</mesh>
```

---

## 📊 Мониторинг метрик

### Lighthouse Performance Score

```bash
# Запустить lighthouse в CI/CD
npm run build && npx lighthouse https://yoursite.com --output-path=./lighthouse.json
```

### Отслеживание Bundle Size

```bash
# Каждый раз при build проверяйте размеры
npm run build
# Результаты в: dist/assets/

# Ожидаемые размеры:
# - 3d-libs: 850-900 KB (можно больше, это three.js)
# - react-dom: 130-140 KB
# - framer: 110-120 KB
# - Остальное: < 50 KB
```

### Web Vitals

```typescript
// Добавьте мониторинг в production
import { getCLS, getFID, getLCP } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getLCP(console.log)
```

---

## 🔄 Обновление зависимостей

### Безопасное обновление

```bash
# Проверить устаревшие пакеты
npm outdated

# Обновить все пакеты безопасно
npm update

# Затем запустите полный тест
npm run build
npm run type-check
npm run lint
```

### После обновления

1. Проверьте bundle размер изменился ли
2. Протестируйте на iOS
3. Запустите lighthouse
4. Убедитесь что нет регрессии производительности

---

## 📚 Дополнительные ресурсы

### Документация
- [Vite - Official Docs](https://vitejs.dev)
- [React - Official Docs](https://react.dev)
- [Three.js - Official Docs](https://threejs.org)
- [Web Vitals - Google](https://web.dev/vitals/)

### Инструменты
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Rollup Analyzer](https://rollup-plugin-visualizer.vercel.app/)

### Performance Tips
- [Google Web Performance](https://web.dev/performance/)
- [MDN Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)
- [WebPageTest](https://www.webpagetest.org/)

---

## ✅ Финальный Checklist

Перед каждым deployment проверьте:

- [ ] Нет TypeScript ошибок
- [ ] Нет ESLint замечаний
- [ ] Build завершился без warnings
- [ ] Bundle size в норме
- [ ] Lighthouse score >= 90
- [ ] Протестировано на iOS (реальном устройстве)
- [ ] PWA работает корректно
- [ ] Нет console errors в production
- [ ] Performance metrics в норме
- [ ] Все пользователи получат обновление

---

**Обновлено:** 26 января 2026  
**Версия:** 1.0.0  
**Статус:** ✅ Активно поддерживается