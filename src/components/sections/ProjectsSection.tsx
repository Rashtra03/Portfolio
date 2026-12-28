import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { projects } from '@/data/portfolio'
import { ArrowUpRight } from 'lucide-react'

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-32 px-6 lg:px-12 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Featured Work
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-16">
            Selected Projects
          </h2>
        </TextReveal>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * idx }}
            >
              <TiltCard className="h-full bg-warm-white rounded-3xl p-8 lg:p-10 border border-charcoal/5 shadow-xl shadow-charcoal/5 flex flex-col justify-between group">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs font-mono font-semibold tracking-widest text-muted-gray uppercase">
                      0{project.id} / Project
                    </span>
                    <div className="w-10 h-10 rounded-full bg-soft-gray flex items-center justify-center group-hover:bg-charcoal group-hover:text-off-white transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <h3 className="font-grotesk text-3xl font-bold text-charcoal mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-gray mb-4">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-muted-gray/90 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 bg-charcoal/5 rounded-full text-xs font-medium text-charcoal"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-charcoal/5 flex flex-wrap gap-2">
                  {project.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="px-3 py-1 bg-soft-gray/80 rounded-md text-xs font-mono text-charcoal/80"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
