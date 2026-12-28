import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { skillCategories } from '@/data/portfolio'
import { Code2, Layout, Server, Wrench, Cpu } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6 text-charcoal" />,
  Layout: <Layout className="w-6 h-6 text-charcoal" />,
  Server: <Server className="w-6 h-6 text-charcoal" />,
  Wrench: <Wrench className="w-6 h-6 text-charcoal" />,
  Cpu: <Cpu className="w-6 h-6 text-charcoal" />,
}

export function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-32 px-6 lg:px-12 relative bg-warm-white/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Technical Expertise
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-16">
            Skills & Tech Stack
          </h2>
        </TextReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
            >
              <TiltCard className="h-full bg-off-white rounded-3xl p-8 border border-charcoal/5 shadow-lg shadow-charcoal/5 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-soft-gray rounded-2xl flex items-center justify-center mb-6">
                    {iconMap[category.icon] || <Code2 className="w-6 h-6 text-charcoal" />}
                  </div>
                  <h3 className="font-grotesk text-2xl font-bold text-charcoal mb-4">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 bg-warm-white border border-charcoal/10 rounded-full text-xs font-medium text-charcoal hover:bg-charcoal hover:text-off-white transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
