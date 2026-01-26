import React, { useEffect, lazy, Suspense, useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { isIOS, getSafeAreaInsets, optimizeForIOS } from './utils/ios'

// Lazy load heavy components
const Hero = lazy(() => import('./components/ui/Hero'))
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection'))
const AboutSection = lazy(() => import('./components/sections/AboutSection'))
const SkillsSection = lazy(() => import('./components/sections/SkillsSection'))
const ContactSection = lazy(() => import('./components/sections/ContactSection'))

// Navigation items - memoized
const NAV_ITEMS = [
  { id: 'hero', label: 'Главная' },
  { id: 'projects', label: 'Проекты' },
  { id: 'skills', label: 'Навыки' },
  { id: 'about', label: 'Обо мне' },
  { id: 'contact', label: 'Контакты' },
] as const

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeNav, setActiveNav] = useState('hero')

  // iOS-specific optimizations
  useEffect(() => {
    if (isIOS()) {
      getSafeAreaInsets()
      optimizeForIOS()
    }
  }, [])

  // Throttled scroll handler - update only every 100ms
  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (ticking) return
      
      ticking = true
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
        setScrollProgress(scrolled)
        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Memoized nav click handler
  const handleNavClick = useCallback((id: string) => {
    setActiveNav(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // Current year - cached
  const currentYear = useMemo(() => new Date().getFullYear(), [])

  return (
    <div className="relative w-full bg-white text-slate-900 ios-font">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 pt-safe px-safe bg-white/80 backdrop-blur-lg border-b border-slate-200/50 z-40"
      >
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Dev
          </motion.div>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-2">
            {NAV_ITEMS.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.id)
                }}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeNav === item.id
                    ? 'bg-blue-100 text-blue-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* Mobile nav indicator */}
          <div className="md:hidden flex gap-1">
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeNav === item.id ? 'bg-blue-500 w-6' : 'bg-slate-300'
                }`}
                aria-label={item.label}
              />
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="pt-safe pb-16 bg-gradient-to-b from-white via-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-safe mt-20">
          <Suspense fallback={<div className="h-96 bg-slate-100 rounded-ios-card animate-pulse" />}>
            <Hero />
          </Suspense>
        </div>
      </section>

      {/* Projects Section */}
      <Suspense fallback={<div className="h-96 bg-slate-100 rounded-ios-card animate-pulse m-8" />}>
        <ProjectsSection />
      </Suspense>

      {/* About Section */}
      <Suspense fallback={<div className="h-96 bg-slate-100 rounded-ios-card animate-pulse m-8" />}>
        <AboutSection />
      </Suspense>

      {/* Skills Section */}
      <Suspense fallback={<div className="h-96 bg-slate-100 rounded-ios-card animate-pulse m-8" />}>
        <SkillsSection />
      </Suspense>

      {/* Contact Section */}
      <Suspense fallback={<div className="h-96 bg-slate-100 rounded-ios-card animate-pulse m-8" />}>
        <ContactSection />
      </Suspense>

      {/* Footer */}
      <footer className="pb-safe px-safe bg-gradient-to-t from-slate-900 to-slate-800 text-white mt-20">
        <div className="max-w-6xl mx-auto py-12 border-t border-slate-700/50">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-8"
          >
            <div>
              <h3 className="text-xl font-bold mb-2">
                Dev Portfolio
              </h3>
              <p className="text-slate-400">
                Создание современных, быстрых и красивых веб-приложений
              </p>
            </div>

            <div className="flex gap-4">
              {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="px-4 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 pt-8 border-t border-slate-700/50 text-center text-slate-400 text-sm"
          >
            <p>
              © {currentYear} Dev Portfolio. Все права защищены. •{' '}
              <span className="text-slate-500">Оптимизирован для iOS и мобильных устройств</span>
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Scroll to top button */}
      {scrollProgress > 20 && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-safe z-40 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Вернуться в начало"
        >
          ↑
        </motion.button>
      )}
    </div>
  )
}

export default App