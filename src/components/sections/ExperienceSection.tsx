import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { experiences } from '@/data/portfolio'
import { Briefcase, Code, Terminal } from 'lucide-react'

export function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-32 px-6 lg:px-12 bg-warm-white/50 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Career Journey
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-16">
            Experience & Activities
          </h2>
        </TextReveal>

        <div className="space-y-8 max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 * idx }}
            >
              <TiltCard className="bg-off-white rounded-3xl p-8 border border-charcoal/5 shadow-lg shadow-charcoal/5 flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-soft-gray rounded-xl flex items-center justify-center">
                      {exp.type === 'internship' ? (
                        <Briefcase className="w-5 h-5 text-charcoal" />
                      ) : exp.type === 'freelance' ? (
                        <Code className="w-5 h-5 text-charcoal" />
                      ) : (
                        <Terminal className="w-5 h-5 text-charcoal" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-grotesk text-xl font-bold text-charcoal">{exp.role}</h3>
                      <p className="text-sm font-medium text-muted-gray">{exp.company}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-gray/90 leading-relaxed pt-2">
                    {exp.description}
                  </p>
                </div>
                <div className="md:text-right flex flex-row md:flex-col justify-between md:justify-start items-center md:items-end gap-2">
                  <span className="px-3.5 py-1 bg-charcoal/5 rounded-full text-xs font-mono text-charcoal">
                    {exp.period}
                  </span>
                  <span className="text-xs uppercase tracking-widest font-semibold text-muted-gray/80">
                    {exp.type}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
