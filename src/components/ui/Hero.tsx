import React, { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Canvas3D from '../three/Canvas3D'
import HeroScene from '../three/HeroScene'
import Button from './Button'
import ErrorBoundary from './ErrorBoundary'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const scrollAnimation = {
  animate: { y: [0, 8, 0] },
  transition: { duration: 2, repeat: Infinity }
}

function HeroComponent() {
  // Memoize variants to prevent recreation
  const memoizedContainerVariants = useMemo(() => containerVariants, [])
  const memoizedItemVariants = useMemo(() => itemVariants, [])
  const memoizedScrollAnimation = useMemo(() => scrollAnimation, [])

  return (
    <section className="relative overflow-hidden rounded-ios-card">
      {/* 3D background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />
      
      <div className="absolute inset-0">
        <ErrorBoundary>
          <Canvas3D>
            <HeroScene />
          </Canvas3D>
        </ErrorBoundary>
      </div>

      {/* Overlay content */}
      <motion.div
        variants={memoizedContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 px-safe py-20 text-center min-h-96 flex flex-col justify-center"
      >
        {/* Decorative badge */}
        <motion.div variants={memoizedItemVariants}>
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-blue-100/80 backdrop-blur-sm">
            <span className="text-blue-700 text-sm font-semibold">✨ Добро пожаловать</span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={memoizedItemVariants}
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-6"
        >
          Привет, я Web Developer
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={memoizedItemVariants}
          className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Создаю современные, быстрые и анимированные приложения с акцентом на <span className="font-semibold text-blue-600">UX</span> и <span className="font-semibold text-purple-600">производительность</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={memoizedItemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg">
            Смотреть проекты
          </Button>
          <Button variant="outline" size="lg">
            Свяжитесь со мной
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={memoizedItemVariants}
          {...memoizedScrollAnimation}
          className="mt-12 text-center"
        >
          <div className="inline-block text-slate-600">
            <div className="text-sm mb-2">Scroll to explore</div>
            <svg className="w-6 h-6 mx-auto animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export const Hero = memo(HeroComponent)
export default Hero
