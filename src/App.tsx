import React, { useEffect, lazy, Suspense, useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { isIOS, getSafeAreaInsets, optimizeForIOS } from './utils/ios'

// Import components
import Footer from '../components/Footer'
import { Carousel } from '../components/Carousel'
import { ContactWindow } from '../components/ContactWindow'
import { ActionButton } from '../components/ActionButton'
import { MessageContainer } from '../components/Message'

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

// Sample carousel items for featured work
const CAROUSEL_ITEMS = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Modern shopping experience with React',
    tags: ['React', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with real-time data',
    tags: ['Next.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    title: 'Mobile App',
    description: 'Native mobile application',
    tags: ['React Native', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    title: 'Web3 Platform',
    description: 'Blockchain integration showcase',
    tags: ['Web3', 'Solidity'],
    image: 'https://images.unsplash.com/photo-1639762681033-cb38f990cb7b?w=400&h=300&fit=crop',
  },
]

// Sample messages for chat demo
const SAMPLE_MESSAGES = [
  { content: 'Hey, how are you?', isSent: false, timestamp: '10:30' },
  { content: "I'm doing great, thanks for asking!", isSent: true, timestamp: '10:31' },
  { content: 'Want to grab coffee later?', isSent: false, timestamp: '10:32' },
  { content: 'Sure! 2 PM at the usual place?', isSent: true, timestamp: '10:33' },
]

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

  const handleNavLogoClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="relative w-full bg-white text-slate-900 ios-font">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* Consolidated Navigation - Desktop + Mobile */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 pt-safe px-safe bg-white/80 backdrop-blur-lg border-b border-slate-200/50 z-40"
      >
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
          <motion.button
            onClick={handleNavLogoClick}
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Home"
          >
            Dev
          </motion.button>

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

      {/* Featured Work Section - Carousel Component */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-6xl mx-auto px-safe">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Избранные проекты</h2>
            <p className="text-slate-600">Потрите для просмотра</p>
          </motion.div>
          <Carousel items={CAROUSEL_ITEMS} onItemClick={(item) => console.log('Clicked:', item)} />
        </div>
      </section>

      {/* Contact Window Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-safe">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <ContactWindow isMobile={false} />
          </motion.div>
        </div>
      </section>

      {/* Chat Demo Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-2xl mx-auto px-safe">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Chat Interface</h2>
            <div className="bg-white rounded-lg shadow-lg p-6 border border-slate-200">
              <MessageContainer messages={SAMPLE_MESSAGES} />
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  title="Send message"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Action Buttons Demo */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-safe">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Быстрые ссылки</h2>
            <div className="flex flex-wrap justify-center gap-6">
              <ActionButton variant="figma" onClick={() => window.open('https://figma.com')}>
                Figma
              </ActionButton>
              <ActionButton variant="github" onClick={() => window.open('https://github.com')}>
                GitHub
              </ActionButton>
              <ActionButton variant="notion" onClick={() => window.open('https://notion.so')}>
                Notion
              </ActionButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* New Footer Component */}
      <Footer companyName="Dev Portfolio" year={currentYear} />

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