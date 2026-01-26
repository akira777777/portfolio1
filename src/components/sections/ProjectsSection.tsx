import { motion } from 'framer-motion'
import Section from '../ui/Section'
import ProjectCard from '../ui/ProjectCard'

const projects = [
  {
    title: 'Barber Auto Copilot',
    description: 'AI-powered barbershop management platform with real-time booking and customer analytics.',
    tags: ['React', 'AI', 'Dashboard'],
    gradient: 'bg-gradient-to-br from-blue-500 to-cyan-400',
  },
  {
    title: 'Dental Clinic Platform',
    description: 'Modern dental clinic website with appointment scheduling and patient portal.',
    tags: ['Next.js', 'TypeScript', 'WebGL'],
    gradient: 'bg-gradient-to-br from-purple-500 to-pink-400',
  },
  {
    title: 'Game Store',
    description: 'E-commerce platform for indie games with 3D product showcase and reviews.',
    tags: ['React', '3D', 'E-commerce'],
    gradient: 'bg-gradient-to-br from-orange-500 to-red-400',
  },
]

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Избранные Проекты"
      description="Инновационные решения, созданные с акцентом на UX и производительность"
      className="bg-gradient-to-b from-white to-slate-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ProjectCard
              {...project}
              onClick={() => undefined}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export default ProjectsSection
