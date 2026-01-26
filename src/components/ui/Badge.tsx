import { motion } from 'framer-motion'

interface BadgeProps {
  readonly label: string
  readonly icon?: React.ReactNode
  readonly variant?: 'default' | 'success' | 'warning' | 'info'
}

export function Badge({ label, icon, variant = 'default' }: Readonly<BadgeProps>) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    info: 'bg-blue-100 text-blue-700',
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${variants[variant]}`}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {label}
    </motion.span>
  )
}

export default Badge
