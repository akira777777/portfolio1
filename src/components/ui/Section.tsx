import { motion, Variants } from 'framer-motion'

interface SectionProps {
  readonly children: React.ReactNode
  readonly title?: string
  readonly description?: string
  readonly id?: string
  readonly className?: string
}

export function Section({ 
  children, 
  title, 
  description,
  id,
  className = ''
}: Readonly<SectionProps>) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
      className={`px-safe py-16 md:py-24 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {(title || description) && (
          <motion.div variants={itemVariants} className="mb-12 text-center">
            {title && (
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent mb-4">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {description}
              </p>
            )}
          </motion.div>
        )}

        <motion.div variants={containerVariants}>
          {children}
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Section
