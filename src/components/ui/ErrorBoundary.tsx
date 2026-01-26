import React, { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

/**
 * Error Boundary для обработки ошибок в 3D компонентах
 * Предотвращает крах всего приложения при проблемах с WebGL
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { 
      hasError: true, 
      error 
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn('3D Component Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="w-full h-full bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20 flex items-center justify-center">
          <div className="text-center p-4">
            <div className="text-2xl mb-2">✨</div>
            <p className="text-sm text-slate-600">3D визуализация недоступна</p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary