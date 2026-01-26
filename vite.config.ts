import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import autoprefixer from 'autoprefixer'
import tailwindcss from 'tailwindcss'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'safari-pinned-tab.svg'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,avif,jpg,jpeg}'],
        // Optimize caching strategies
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              }
            }
          }
        ],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/, /\.json$/]
      },
      manifest: {
        name: 'Portfolio - Mobile Optimized',
        short_name: 'Portfolio',
        description: 'Professional portfolio optimized for mobile devices',
        theme_color: '#000000',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        screenshots: [
          {
            src: 'screenshot-540.png',
            sizes: '540x720',
            type: 'image/png',
            form_factor: 'narrow'
          },
          {
            src: 'screenshot-1280.png',
            sizes: '1280x720',
            type: 'image/png',
            form_factor: 'wide'
          }
        ]
      }
    })
  ],
  build: {
    target: ['es2020', 'safari14'],
    minify: 'esbuild',
    sourcemap: false,
    reportCompressedSize: false, // Speed up builds
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Aggressive code splitting for better caching
        manualChunks: (id) => {
          // Split three.js and related libs into own chunk
          if (id.includes('node_modules/three') || 
              id.includes('node_modules/@react-three')) {
            return '3d-libs'
          }
          
          if (id.includes('node_modules/react') && !id.includes('react-dom')) {
            return 'react-core'
          }
          
          if (id.includes('node_modules/react-dom')) {
            return 'react-dom'
          }
          
          if (id.includes('node_modules/framer-motion')) {
            return 'framer'
          }
          
          if (id.includes('node_modules/react-router-dom')) {
            return 'router'
          }
          
          // App-specific chunks
          if (id.includes('src/components/three')) {
            return '3d-components'
          }
          
          if (id.includes('src/components/sections')) {
            return 'sections'
          }
        }
      }
    },
    // Optimize for mobile
    cssCodeSplit: true,
    assetsInlineLimit: 4096
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: true
  },
  preview: {
    host: '0.0.0.0',
    port: 4173
  },
  css: {
    postcss: {
      plugins: [
        autoprefixer({
          overrideBrowserslist: ['last 2 versions', 'safari >= 11']
        }),
        tailwindcss,
      ]
    }
  },
  define: {
    __VITE_IS_MOBILE__: JSON.stringify('window.matchMedia("(max-width: 768px)").matches'),
    __VITE_IS_IOS__: JSON.stringify('/iPad|iPhone|iPod/.test(navigator.userAgent)')
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
    exclude: ['node_modules']
  }
})