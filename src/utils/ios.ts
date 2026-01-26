/**
 * iOS Detection and Utility Functions
 * Optimized with caching and performance improvements
 */

// Cached device detection results
let cachedIsIOS: boolean | null = null
let cachedIsiPhone: boolean | null = null
let cachedIsiPad: boolean | null = null
let cachedIOSVersion: number | null | undefined
let cachedSafeAreaInsets: { top: number; right: number; bottom: number; left: number } | null = null

// Device Detection with caching
export const isIOS = (): boolean => {
  cachedIsIOS ??= /iPad|iPhone|iPod/.test(navigator.userAgent)
  return cachedIsIOS
}

export const isIOSSafari = (): boolean => {
  return isIOS() && /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent)
}

export const isiPhone = (): boolean => {
  cachedIsiPhone ??= /iPhone/.test(navigator.userAgent)
  return cachedIsiPhone
}

export const isiPad = (): boolean => {
  cachedIsiPad ??= /iPad/.test(navigator.userAgent)
  return cachedIsiPad
}

// iOS Version Detection with caching
export const getIOSVersion = (): number | null => {
  if (cachedIOSVersion !== undefined) {
    return cachedIOSVersion
  }
  
  if (!isIOS()) {
    cachedIOSVersion = null
    return null
  }
  
  const match = /OS (\d+)_(\d+)_?(\d+)?/.exec(navigator.userAgent)
  cachedIOSVersion = match ? Number.parseInt(match[1], 10) : null
  return cachedIOSVersion
}

// Safe Area Support - with caching
export const getSafeAreaInsets = (): { top: number; right: number; bottom: number; left: number } => {
  if (cachedSafeAreaInsets) {
    return cachedSafeAreaInsets
  }
  
  if (typeof CSS === 'undefined' || !CSS.supports('padding: env(safe-area-inset-top)')) {
    cachedSafeAreaInsets = { top: 0, right: 0, bottom: 0, left: 0 }
    return cachedSafeAreaInsets
  }

  const computeInset = (property: string): number => {
    const element = document.createElement('div')
    element.style.position = 'fixed'
    element.style.top = '0'
    element.style.left = '0'
    element.style.padding = `env(${property})`
    document.body.appendChild(element)

    const computedStyle = globalThis.getComputedStyle(element)
    const inset = Number.parseInt(computedStyle.paddingTop || '0', 10)

    element.remove()
    return inset
  }

  cachedSafeAreaInsets = {
    top: computeInset('safe-area-inset-top'),
    right: computeInset('safe-area-inset-right'),
    bottom: computeInset('safe-area-inset-bottom'),
    left: computeInset('safe-area-inset-left')
  }
  
  return cachedSafeAreaInsets
}

// Haptic Feedback
export const triggerHapticFeedback = (type: 'light' | 'medium' | 'heavy' = 'light'): void => {
  if (!isIOS() || !navigator.vibrate) return
  
  const patterns = {
    light: [10],
    medium: [20],
    heavy: [30]
  }
  
  navigator.vibrate(patterns[type])
}

// iOS-specific Performance Optimizations
export const optimizeForIOS = (): void => {
  if (!isIOS()) return

  // Prevent zoom on input focus
  const viewport = document.querySelector('meta[name="viewport"]')
  if (viewport) {
    viewport.setAttribute(
      'content',
      'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
    )
  }

  // Prevent pull-to-refresh
  document.body.style.overscrollBehavior = 'none'

  // Optimize touch events
  document.documentElement.style.touchAction = 'manipulation'

  // Disable webkit callout on long press
  const style = document.documentElement.style as any
  style.WebkitTouchCallout = 'none'
}

// Viewport Height Fix for iOS - cached
let cachedViewportHeight: number | null = null
let viewportHeightCacheTime = 0

export const getViewportHeight = (): number => {
  // Cache viewport height for 1 second
  const now = Date.now()
  if (cachedViewportHeight !== null && (now - viewportHeightCacheTime) < 1000) {
    return cachedViewportHeight
  }
  
  if (isIOS()) {
    // Use visual viewport API if available
    if (window.visualViewport) {
      cachedViewportHeight = window.visualViewport.height
      viewportHeightCacheTime = now
      return cachedViewportHeight
    }
    
    // Fallback: use window.innerHeight
    cachedViewportHeight = window.innerHeight
    viewportHeightCacheTime = now
    return cachedViewportHeight
  }
  
  return window.innerHeight
}

// iOS Network Connection Quality
export const getNetworkConnectionInfo = () => {
  type NavigatorConnection = {
    effectiveType?: string
    downlink?: number
    rtt?: number
    saveData?: boolean
  }
  
  const connection: NavigatorConnection | undefined = 
    (navigator as any).connection || 
    (navigator as any).mozConnection || 
    (navigator as any).webkitConnection
  
  if (!connection) return null

  return {
    effectiveType: connection.effectiveType || 'unknown',
    downlink: connection.downlink,
    rtt: connection.rtt,
    saveData: connection.saveData || false
  }
}

// iOS Animation Performance Helper
export const createIOSOptimizedAnimation = (element: HTMLElement, properties: string[]) => {
  if (!isIOS()) return

  // Enable hardware acceleration
  element.style.transform = 'translateZ(0)'
  element.style.willChange = properties.join(', ')
  element.style.backfaceVisibility = 'hidden'

  // Clean up after animation
  const cleanup = () => {
    element.style.willChange = 'auto'
  }

  return cleanup
}

// PWA Installation Detection
export const isPWAInstalled = (): boolean => {
  return (
    globalThis.matchMedia('(display-mode: standalone)').matches ||
    globalThis.matchMedia('(display-mode: fullscreen)').matches ||
    (navigator as any).standalone === true
  )
}

// iOS-specific Event Listeners
export const addIOSEventListeners = (): void => {
  if (!isIOS()) return

  // Handle orientation changes - debounced
  let orientationTimeout: ReturnType<typeof setTimeout>
  globalThis.addEventListener('orientationchange', () => {
    clearTimeout(orientationTimeout)
    orientationTimeout = setTimeout(() => {
      globalThis.dispatchEvent(new Event('resize'))
      // Reset viewport height cache
      cachedViewportHeight = null
    }, 100)
  })

  // Handle visibility changes
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // App went to background - pause animations
      document.documentElement.style.animationPlayState = 'paused'
    } else {
      // App came to foreground - resume animations
      document.documentElement.style.animationPlayState = 'running'
    }
  })
}

// Initialize iOS optimizations - run once
export const initializeIOSOptimizations = (): void => {
  optimizeForIOS()
  addIOSEventListeners()
  
  // Add iOS-specific CSS classes
  if (isIOS()) {
    const root = document.documentElement
    root.classList.add('ios')
    
    if (isiPhone()) {
      root.classList.add('iphone')
    }
    
    if (isiPad()) {
      root.classList.add('ipad')
    }
    
    if (isPWAInstalled()) {
      root.classList.add('pwa')
    }
    
    const version = getIOSVersion()
    if (version) {
      root.classList.add(`ios-${version}`)
    }
  }
}