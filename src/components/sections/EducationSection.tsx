import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { educationList } from '@/data/portfolio'
import { GraduationCap, Award, BookOpen } from 'lucide-react'

export function EducationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const icons = [GraduationCap, Award, BookOpen]

  return (
    <section id="education" className="py-32 px-6 lg:px-12 relative bg-warm-white/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Academic Background
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-16">
            Education Timeline
          </h2>
        </TextReveal>

        <div className="space-y-8 max-w-4xl mx-auto">
          {educationList.map((edu, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 * idx }}
              >
                <TiltCard className="bg-off-white rounded-3xl p-8 border border-charcoal/5 shadow-lg shadow-charcoal/5 flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-soft-gray rounded-2xl flex items-center justify-center shrink-0 mt-1">
                      <Icon className="w-6 h-6 text-charcoal" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-grotesk text-xl sm:text-2xl font-bold text-charcoal">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-muted-gray">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-muted-gray/90 leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    </div>
                  </div>

                  <div className="md:text-right flex flex-row md:flex-col justify-between md:justify-start items-center md:items-end gap-3 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-charcoal/5">
                    <span className="px-3.5 py-1.5 bg-charcoal/5 rounded-full text-xs font-mono font-medium text-charcoal">
                      {edu.period}
                    </span>
                    {edu.score && (
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-500/20">
                        {edu.score}
                      </span>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
