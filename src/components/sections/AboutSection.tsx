import { motion } from 'framer-motion'
import Section from '../ui/Section'

export function AboutSection() {
  const stats = [
    { label: 'Проектов', value: '25+' },
    { label: 'Годы опыта', value: '5+' },
    { label: 'Довольных клиентов', value: '50+' },
    { label: 'Технологий', value: '30+' },
  ]

  return (
    <Section
      id="about"
      title="Обо Мне"
      className="bg-gradient-to-b from-white to-slate-50"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <p className="text-lg text-slate-700 leading-relaxed">
            Я специализируюсь на создании высокопроизводительных, интерактивных веб-приложений с акцентом на UX и визуальные эффекты. Мой подход сочетает инновационный дизайн с чистым, оптимизированным кодом.
          </p>
          
          <p className="text-lg text-slate-700 leading-relaxed">
            С более чем 5 годами опыта, я помогал стартапам и компаниям трансформировать идеи в цифровые продукты, которые впечатляют и функционируют безупречно.
          </p>

          <div className="pt-4">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Специализация</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 flex-shrink-0 bg-blue-500 rounded-full" />
                {/* spacer */}
                Фронтенд разработка (React, TypeScript, Next.js)
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 flex-shrink-0 bg-purple-500 rounded-full" />
                {/* spacer */}
                3D веб-графика (Three.js, React Three Fiber)
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 flex-shrink-0 bg-pink-500 rounded-full" />
                {/* spacer */}
                Оптимизация производительности и мобильные приложения
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 flex-shrink-0 bg-orange-500 rounded-full" />
                {/* spacer */}
                UI/UX дизайн и анимации (Framer Motion, Tailwind)
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-ios-card p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <motion.div 
                className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

export default AboutSection
