import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'
import './styles/ios.css'
import { initializeIOSOptimizations } from './utils/ios'

// Initialize iOS optimizations
initializeIOSOptimizations()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)