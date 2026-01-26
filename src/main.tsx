/// <reference types="vite/client" />
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'
import './styles/ios.css'
import './styles/animations.css'
import { initializeIOSOptimizations } from './utils/ios'

// Initialize iOS optimizations
initializeIOSOptimizations()

// Register service worker only in production and when the file is served with the right MIME type
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    const swUrl = '/sw.js'
    fetch(swUrl, { method: 'HEAD' })
      .then((response) => {
        const contentType = response.headers.get('content-type') || ''
        if (response.ok && contentType.includes('javascript')) {
          return navigator.serviceWorker.register(swUrl)
        }
        console.info('Skipping service worker registration: sw.js missing or served with invalid MIME type')
        return null
      })
      .catch((error) => {
        console.warn('Service worker registration skipped:', error)
      })
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)