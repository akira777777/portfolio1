import { motion } from 'framer-motion'

interface ProjectCardProps {
  readonly title: string
  readonly description: string
  readonly tags: string[]
  readonly gradient: string
  readonly icon?: React.ReactNode
  readonly onClick?: () => void
}

export function ProjectCard({ 
  title, 
  description, 
  tags, 
  gradient,
  icon,
  onClick 
}: Readonly<ProjectCardProps>) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden rounded-ios-card p-6 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 ${gradient}`}
      onClick={onClick}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 bg-white/10" />
      
      {/* Content */}
      <div className="relative z-10">
        {icon && (
          <motion.div 
            initial={{ rotate: -10 }}
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-12 h-12 mb-4"
          >
            {icon}
          </motion.div>
        )}
        
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/80 text-sm mb-4 line-clamp-3">{description}</p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="px-3 py-1 rounded-full bg-white/20 text-white/90 text-xs font-medium backdrop-blur-sm"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
