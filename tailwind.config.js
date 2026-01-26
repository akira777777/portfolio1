/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'media', // Respects system preference
  theme: {
    extend: {
      // iOS-specific spacing that accounts for safe areas
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
        '18': '4.5rem', // 72px - iOS minimum touch target
        '22': '5.5rem', // 88px
      },
      // iOS-optimized heights
      height: {
        'screen-ios': '100vh',
        'screen-dynamic': '100dvh',
        'screen-small': '100svh'
      },
      minHeight: {
        'screen-ios': '100vh',
        'screen-dynamic': '100dvh',
        'touch-target': '44px' // iOS minimum touch target
      },
      minWidth: {
        'touch-target': '44px' // iOS minimum touch target
      },
      // Premium color palette
      colors: {
        // iOS system colors (light/dark adaptive)
        'ios-blue': '#007AFF',
        'ios-green': '#34C759',
        'ios-indigo': '#5856D6',
        'ios-orange': '#FF9500',
        'ios-pink': '#FF2D92',
        'ios-purple': '#AF52DE',
        'ios-red': '#FF3B30',
        'ios-teal': '#30B0C7',
        'ios-yellow': '#FFCC00',
        'ios-gray': '#8E8E93',
        'ios-gray2': '#AEAEB2',
        'ios-gray3': '#C7C7CC',
        'ios-gray4': '#D1D1D6',
        'ios-gray5': '#E5E5EA',
        'ios-gray6': '#F2F2F7',
        // iOS background colors
        'ios-background': '#F2F2F7',
        'ios-background-secondary': '#FFFFFF',
        'ios-background-tertiary': '#FFFFFF',
        // iOS label colors
        'ios-label': '#000000',
        'ios-label-secondary': '#3C3C43',
        'ios-label-tertiary': '#3C3C43',
        'ios-label-quaternary': '#3C3C43',
        // Premium gradient colors
        'gradient-from': '#0f172a',
        'gradient-to': '#1e293b',
        'accent-primary': '#3b82f6',
        'accent-secondary': '#8b5cf6',
      },
      // iOS-optimized typography
      fontFamily: {
        'ios': ['-apple-system', 'BlinkMacSystemFont', 'San Francisco', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        'ios-caption2': ['11px', { lineHeight: '13px', fontWeight: '400' }],
        'ios-caption1': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'ios-footnote': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'ios-subheadline': ['15px', { lineHeight: '20px', fontWeight: '400' }],
        'ios-callout': ['16px', { lineHeight: '21px', fontWeight: '400' }],
        'ios-body': ['17px', { lineHeight: '22px', fontWeight: '400' }],
        'ios-headline': ['17px', { lineHeight: '22px', fontWeight: '600' }],
        'ios-title3': ['20px', { lineHeight: '25px', fontWeight: '400' }],
        'ios-title2': ['22px', { lineHeight: '28px', fontWeight: '400' }],
        'ios-title1': ['28px', { lineHeight: '34px', fontWeight: '400' }],
        'ios-large-title': ['34px', { lineHeight: '41px', fontWeight: '400' }],
      },
      // iOS-optimized border radius
      borderRadius: {
        'ios': '8px',
        'ios-button': '12px',
        'ios-card': '16px',
      },
      // Premium shadows with depth
      boxShadow: {
        'ios': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'ios-elevated': '0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
        'ios-card': '0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.05)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.15)',
        'premium-lg': '0 30px 80px rgba(0, 0, 0, 0.2)',
        'glow': '0 0 30px rgba(59, 130, 246, 0.3)',
      },
      // Premium gradients
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
        'gradient-premium': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      },
      // iOS-optimized animations
      animation: {
        'ios-bounce': 'bounce 0.3s ease-in-out',
        'ios-fade': 'fadeIn 0.2s ease-out',
        'ios-slide-up': 'slideUp 0.3s ease-out',
        'ios-scale': 'scaleIn 0.2s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(59, 130, 246, 0.6)' },
        },
        'pulse-glow': {
          '0%': { opacity: '1' },
          '50%': { opacity: '0.7' },
          '100%': { opacity: '1' },
        },
      },
      // iOS-optimized transitions
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '350': '350ms',
      },
      transitionTimingFunction: {
        'ios': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'ios-spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }
    },
  },
  plugins: [
    // iOS-specific utilities
    function({ addUtilities, addComponents }) {
      const newUtilities = {
        // Touch optimizations
        '.touch-none': {
          'touch-action': 'none',
        },
        '.touch-pan-x': {
          'touch-action': 'pan-x',
        },
        '.touch-pan-y': {
          'touch-action': 'pan-y',
        },
        '.touch-manipulation': {
          'touch-action': 'manipulation',
        },
        // iOS scroll optimization
        '.scroll-ios': {
          '-webkit-overflow-scrolling': 'touch',
          'overscroll-behavior': 'contain',
        },
        // Hardware acceleration
        '.gpu-accelerated': {
          'transform': 'translateZ(0)',
          'will-change': 'transform',
          'backface-visibility': 'hidden',
        },
        // Safe area utilities
        '.pt-safe': {
          'padding-top': 'max(1rem, env(safe-area-inset-top))',
        },
        '.pb-safe': {
          'padding-bottom': 'max(1rem, env(safe-area-inset-bottom))',
        },
        '.pl-safe': {
          'padding-left': 'max(1rem, env(safe-area-inset-left))',
        },
        '.pr-safe': {
          'padding-right': 'max(1rem, env(safe-area-inset-right))',
        },
        '.px-safe': {
          'padding-left': 'max(1rem, env(safe-area-inset-left))',
          'padding-right': 'max(1rem, env(safe-area-inset-right))',
        },
        '.py-safe': {
          'padding-top': 'max(1rem, env(safe-area-inset-top))',
          'padding-bottom': 'max(1rem, env(safe-area-inset-bottom))',
        },
        // iOS-specific tap highlight removal
        '.tap-highlight-transparent': {
          '-webkit-tap-highlight-color': 'transparent',
        },
        // iOS font smoothing
        '.font-smooth': {
          '-webkit-font-smoothing': 'antialiased',
          '-moz-osx-font-smoothing': 'grayscale',
        },
      };

      const newComponents = {
        // Premium button component
        '.btn-ios': {
          'display': 'inline-flex',
          'align-items': 'center',
          'justify-content': 'center',
          'border-radius': '12px',
          'padding': '12px 24px',
          'font-weight': '600',
          'min-height': '44px',
          'min-width': '44px',
          'touch-action': 'manipulation',
          '-webkit-tap-highlight-color': 'transparent',
          'transition': 'all 0.2s ease-out',
          'user-select': 'none',
          'position': 'relative',
          'overflow': 'hidden',
          '&:active': {
            'transform': 'scale(0.96)',
          },
          '&:hover': {
            'transform': 'translateY(-2px)',
            'box-shadow': '0 8px 16px rgba(0, 0, 0, 0.15)',
          },
        },
        // Premium card component
        '.card-ios': {
          'background-color': '#FFFFFF',
          'border-radius': '16px',
          'box-shadow': '0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.05)',
          'padding': '20px',
          'overflow': 'hidden',
          'position': 'relative',
          'transition': 'all 0.3s ease-out',
          '&:hover': {
            'box-shadow': '0 20px 50px rgba(0, 0, 0, 0.15)',
            'transform': 'translateY(-4px)',
          },
        },
        // iOS input component
        '.input-ios': {
          'appearance': 'none',
          'border-radius': '8px',
          'border': '1px solid #D1D5DB',
          'padding': '12px 16px',
          'font-size': '16px', // Prevents zoom on iOS
          'background-color': 'transparent',
          'min-height': '44px',
          'touch-action': 'manipulation',
          'transition': 'all 0.2s ease-out',
          '&:focus': {
            'outline': 'none',
            'border-color': '#007AFF',
            'box-shadow': '0 0 0 3px rgba(0, 122, 255, 0.1)',
          },
        },
      };

      addUtilities(newUtilities);
      addComponents(newComponents);
    },
  ],
  // Optimize for iOS Safari
  corePlugins: {
    preflight: true,
  },
  future: {
    hoverOnlyWhenSupported: true, // Prevents hover states on touch devices
  },
};