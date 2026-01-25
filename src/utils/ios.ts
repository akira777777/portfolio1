/**
 * iOS Detection and Utility Functions
 */

// Device Detection
export const isIOS = (): boolean => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
};

export const isIOSSafari = (): boolean => {
  return isIOS() && /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
};

export const isiPhone = (): boolean => {
  return /iPhone/.test(navigator.userAgent);
};

export const isiPad = (): boolean => {
  return /iPad/.test(navigator.userAgent);
};

// iOS Version Detection
export const getIOSVersion = (): number | null => {
  if (!isIOS()) return null;
  
  const match = navigator.userAgent.match(/OS (\d+)_(\d+)_?(\d+)?/);
  if (!match) return null;
  
  return parseInt(match[1], 10);
};

// Safe Area Support
export const getSafeAreaInsets = () => {
  if (typeof CSS === 'undefined' || !CSS.supports('padding: env(safe-area-inset-top)')) {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }

  const computeInset = (property: string): number => {
    const element = document.createElement('div');
    element.style.position = 'fixed';
    element.style.top = '0';
    element.style.left = '0';
    element.style.padding = `env(${property})`;
    document.body.appendChild(element);
    
    const computedStyle = window.getComputedStyle(element);
    const inset = parseInt(computedStyle.paddingTop || '0', 10);
    
    document.body.removeChild(element);
    return inset;
  };

  return {
    top: computeInset('safe-area-inset-top'),
    right: computeInset('safe-area-inset-right'),
    bottom: computeInset('safe-area-inset-bottom'),
    left: computeInset('safe-area-inset-left')
  };
};

// Haptic Feedback
export const triggerHapticFeedback = (type: 'light' | 'medium' | 'heavy' = 'light'): void => {
  if (!isIOS() || !navigator.vibrate) return;
  
  const patterns = {
    light: [10],
    medium: [20],
    heavy: [30]
  };
  
  navigator.vibrate(patterns[type]);
};

// iOS-specific Performance Optimizations
export const optimizeForIOS = () => {
  if (!isIOS()) return;

  // Prevent zoom on input focus
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) {
    viewport.setAttribute(
      'content',
      'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
    );
  }

  // Prevent pull-to-refresh
  document.body.style.overscrollBehavior = 'none';

  // Optimize touch events
  document.documentElement.style.touchAction = 'manipulation';
};

// Viewport Height Fix for iOS
export const getViewportHeight = (): number => {
  if (isIOS()) {
    // Use visual viewport API if available
    if (window.visualViewport) {
      return window.visualViewport.height;
    }
    
    // Fallback: use window.innerHeight but account for iOS Safari bottom bar
    const isPortrait = window.innerHeight > window.innerWidth;
    const adjustment = isPortrait ? 0 : 0; // iOS Safari adjusts automatically in most cases
    
    return window.innerHeight - adjustment;
  }
  
  return window.innerHeight;
};

// iOS Battery Status (if supported)
export const getBatteryStatus = async (): Promise<any> => {
  if (!isIOS() || !('getBattery' in navigator)) {
    return null;
  }

  try {
    // @ts-ignore - Battery API not in TypeScript definitions
    const battery = await navigator.getBattery();
    return {
      level: battery.level,
      charging: battery.charging,
      chargingTime: battery.chargingTime,
      dischargingTime: battery.dischargingTime
    };
  } catch (error) {
    console.warn('Battery status not available:', error);
    return null;
  }
};

// PWA Installation Detection
export const isPWAInstalled = (): boolean => {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.matchMedia('(display-mode: fullscreen)').matches ||
         // @ts-ignore - iOS specific check
         window.navigator.standalone === true;
};

// iOS Animation Performance Helper
export const createIOSOptimizedAnimation = (element: HTMLElement, properties: string[]) => {
  if (!isIOS()) return;

  // Enable hardware acceleration
  element.style.transform = 'translateZ(0)';
  element.style.willChange = properties.join(', ');
  element.style.backfaceVisibility = 'hidden';

  // Clean up after animation
  const cleanup = () => {
    element.style.willChange = 'auto';
  };

  return cleanup;
};

// iOS Network Connection Quality
export const getNetworkConnectionInfo = () => {
  // @ts-ignore - Connection API not fully supported in TS
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  
  if (!connection) return null;

  return {
    effectiveType: connection.effectiveType,
    downlink: connection.downlink,
    rtt: connection.rtt,
    saveData: connection.saveData
  };
};

// iOS Memory Management
export const getMemoryInfo = () => {
  // @ts-ignore - Memory API not in TS definitions
  if ((performance as any).memory) {
    return {
      usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
      totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
      jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit
    };
  }
  return null;
};

// iOS-specific Event Listeners
export const addIOSEventListeners = () => {
  if (!isIOS()) return;

  // Handle orientation changes
  window.addEventListener('orientationchange', () => {
    // Delay to allow orientation to complete
    setTimeout(() => {
      // Trigger resize events
      window.dispatchEvent(new Event('resize'));
    }, 100);
  });

  // Handle app state changes
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // App went to background
      console.log('App backgrounded');
    } else {
      // App came to foreground
      console.log('App foregrounded');
    }
  });

  // Handle PWA state changes
  if (isPWAInstalled()) {
    window.addEventListener('beforeunload', () => {
      // Save app state before closing
      console.log('PWA closing');
    });
  }
};

// Initialize iOS optimizations
export const initializeIOSOptimizations = () => {
  optimizeForIOS();
  addIOSEventListeners();
  
  // Add iOS-specific CSS classes
  if (isIOS()) {
    document.documentElement.classList.add('ios');
    
    if (isiPhone()) {
      document.documentElement.classList.add('iphone');
    }
    
    if (isiPad()) {
      document.documentElement.classList.add('ipad');
    }
    
    if (isPWAInstalled()) {
      document.documentElement.classList.add('pwa');
    }
    
    const version = getIOSVersion();
    if (version) {
      document.documentElement.classList.add(`ios-${version}`);
    }
  }
};