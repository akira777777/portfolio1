import React from 'react'
import { motion } from 'framer-motion'
import Canvas3D from '../three/Canvas3D'
import HeroScene from '../three/HeroScene'

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-ios card-ios">
      {/* 3D background */}
      <div className="absolute inset-0">
        <Canvas3D>
          <HeroScene />
        </Canvas3D>
      </div>

      {/* Overlay content */}
      <div className="relative z-10 px-safe py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-ios-large-title font-bold text-ios-label"
        >
          Привет, я Web Developer
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-3 text-ios-body text-ios-label-secondary max-w-2xl mx-auto"
        >
          Создаю современные, быстрые и анимированные приложения с акцентом на UX и производительность.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <a href="#projects" className="btn-ios bg-ios-blue text-white">Мои проекты</a>
          <a href="#contact" className="btn-ios bg-white text-ios-label border border-ios-gray4">Контакты</a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
