import { motion } from 'framer-motion'
import { memo, useMemo } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  readonly children: React.ReactNode
  readonly variant?: 'primary' | 'secondary' | 'outline'
  readonly size?: 'sm' | 'md' | 'lg'
  readonly className?: string
}

const VARIANT_STYLES = {
  primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg',
  secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
  outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50',
} as const

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
} as const

const hoverTapVariants = {
  whileHover: { scale: 1.02, y: -2 },
  whileTap: { scale: 0.98 }
}

function ButtonComponent({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props
}: Readonly<ButtonProps>) {
  const classNames = useMemo(() => {
    return `btn-ios rounded-ios-button font-semibold transition-all duration-200 ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`
  }, [variant, size, className])

  return (
    <motion.button
      {...hoverTapVariants}
      className={classNames}
      {...(props as any)}
    >
      {children}
    </motion.button>
  )
}

export const Button = memo(ButtonComponent)
export default Button
