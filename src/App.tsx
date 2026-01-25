import React, { useEffect, lazy, Suspense } from 'react'
import { isIOS, getSafeAreaInsets } from './utils/ios'
const Hero = lazy(() => import('./components/ui/Hero'))

function App() {
  useEffect(() => {
    // Log device information for debugging
    console.log('iOS Device:', isIOS())
    if (isIOS()) {
      const safeArea = getSafeAreaInsets()
      console.log('Safe Area Insets:', safeArea)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 ios-font">
      {/* Safe area compatible header */}
      <header className="pt-safe px-safe bg-white shadow-ios">
        <div className="max-w-4xl mx-auto py-4">
          <h1 className="text-ios-large-title font-bold text-ios-label">
            Portfolio
          </h1>
          <p className="text-ios-body text-ios-label-secondary mt-2">
            Mobile-optimized portfolio for iOS
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="px-safe py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* 3D Hero section (lazy-loaded to reduce initial bundle) */}
          <Suspense fallback={<div className="card-ios h-64" />}> 
            <Hero />
          </Suspense>

          {/* Hero section */}
          <section className="card-ios text-center">
            <h2 className="text-ios-title1 font-semibold text-ios-label mb-4">
              Welcome to my Portfolio
            </h2>
            <p className="text-ios-body text-ios-label-secondary mb-6">
              This portfolio is optimized for iOS devices with proper safe area handling,
              touch gestures, and performance optimizations.
            </p>
            <button 
              className="btn-ios bg-ios-blue text-white font-semibold px-6 py-3 rounded-ios-button"
              onClick={() => console.log('Button clicked!')}
            >
              Get Started
            </button>
          </section>

          {/* Features grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-ios">
              <h3 className="text-ios-headline font-semibold text-ios-label mb-3">
                🍎 iOS Optimized
              </h3>
              <p className="text-ios-body text-ios-label-secondary">
                Native iOS experience with proper safe area handling and touch optimizations.
              </p>
            </div>

            <div className="card-ios">
              <h3 className="text-ios-headline font-semibold text-ios-label mb-3">
                🚀 PWA Ready
              </h3>
              <p className="text-ios-body text-ios-label-secondary">
                Progressive Web App with offline support and app-like experience.
              </p>
            </div>

            <div className="card-ios">
              <h3 className="text-ios-headline font-semibold text-ios-label mb-3">
                ⚡ Performance
              </h3>
              <p className="text-ios-body text-ios-label-secondary">
                Optimized for battery life and smooth 60fps animations.
              </p>
            </div>

            <div className="card-ios">
              <h3 className="text-ios-headline font-semibold text-ios-label mb-3">
                📱 Responsive
              </h3>
              <p className="text-ios-body text-ios-label-secondary">
                Perfect layout on all iPhone and iPad screen sizes.
              </p>
            </div>
          </section>

          {/* Demo section */}
          <section className="card-ios">
            <h3 className="text-ios-title2 font-semibold text-ios-label mb-4">
              iOS Features Demo
            </h3>
            
            <div className="space-y-4">
              {/* Touch demo */}
              <div className="bg-ios-background rounded-ios p-4">
                <h4 className="text-ios-headline font-medium mb-2">Touch Optimization</h4>
                <button 
                  className="btn-ios bg-ios-green text-white mr-2 mb-2"
                  onClick={() => alert('Touch optimized button!')}
                >
                  Touch Me
                </button>
                <button 
                  className="btn-ios bg-ios-orange text-white mr-2 mb-2"
                  onClick={() => console.log('Another button')}
                >
                  Or Me
                </button>
              </div>

              {/* Form demo */}
              <div className="bg-ios-background rounded-ios p-4">
                <h4 className="text-ios-headline font-medium mb-2">iOS Input Handling</h4>
                <input 
                  type="text" 
                  placeholder="Type here (won't zoom on iOS)"
                  className="input-ios w-full mb-2"
                />
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="input-ios w-full"
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Safe area compatible footer */}
      <footer className="pb-safe px-safe bg-ios-gray6 border-t border-ios-gray4 mt-12">
        <div className="max-w-4xl mx-auto py-6 text-center">
          <p className="text-ios-caption1 text-ios-label-secondary">
            © 2025 Portfolio - Optimized for iOS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App