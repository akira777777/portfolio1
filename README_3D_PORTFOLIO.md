# 3D Портфолио (React Three Fiber)

## Обзор
Этот проект содержит 3D hero сцену на базе Three.js/R3F/Drei, оптимизированную для мобильных и iOS: адаптивный DPR, frameloop="demand", лёгкая геометрия.

## Компоненты
- [src/components/three/Canvas3D.tsx](src/components/three/Canvas3D.tsx) — обёртка Canvas с мобильной оптимизацией
- [src/components/three/HeroScene.tsx](src/components/three/HeroScene.tsx) — лёгкая сцена (torus knot) как плейсхолдер
- [src/components/ui/Hero.tsx](src/components/ui/Hero.tsx) — UI оверлей с Framer Motion

## Установка
```bash
npm install three @react-three/fiber @react-three/drei --legacy-peer-deps
npm run dev
```

## Замена плейсхолдера на GLTF-модель
1. Добавьте файл модели в [src/assets/models](src/assets/models) (например, `hero.glb`).
2. Замените содержимое в HeroScene:
```tsx
import { useGLTF } from '@react-three/drei'

function Model() {
  const { scene } = useGLTF('/assets/models/hero.glb')
  return <primitive object={scene} />
}
```
3. Настройте освещение и материалы по необходимости.

## Производительность
- frameloop="demand" экономит батарею в покое
- AdaptiveDpr снижает DPR под нагрузкой
- Ограничение DPR на iOS предотвращает перегрев

## Дальнейшие шаги
- Добавить постпроцессинг (Bloom/ToneMapping) с учётом мобильной нагрузки
- Интерактивность: hover/tap реакции, перетаскивание, автоповорот
- Раздел «Проекты» с 3D карточками и плавными переходами
