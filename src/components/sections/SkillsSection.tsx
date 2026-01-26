import { motion } from 'framer-motion'
import Section from '../ui/Section'
import Badge from '../ui/Badge'

const skills = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'] },
  { category: '3D & Graphics', items: ['Three.js', 'React Three Fiber', 'WebGL', 'Blender'] },
  { category: 'Backend', items: ['Node.js', 'PostgreSQL', 'API Design', 'DevOps'] },
  { category: 'Tools', items: ['Vite', 'Git', 'Figma', 'VSCode'] },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
}

export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Навыки и Технологии"
      description="Полный стек инструментов для создания современных web-приложений"
      className="bg-gradient-to-b from-slate-50 to-white"
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {skills.map((skillGroup) => (
          <motion.div key={skillGroup.category} variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill) => (
                <motion.div
                  key={skill}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  <Badge 
                    label={skill}
                    variant="info"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

export default SkillsSection
