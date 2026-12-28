import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { certificationsList } from '@/data/portfolio'
import { ShieldCheck, ExternalLink } from 'lucide-react'

export function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="certifications" className="py-32 px-6 lg:px-12 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Verified Knowledge
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-16">
            Certifications & Badges
          </h2>
        </TextReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsList.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
            >
              <TiltCard className="h-full bg-warm-white rounded-3xl p-8 border border-charcoal/5 shadow-lg shadow-charcoal/5 flex flex-col justify-between group">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-soft-gray rounded-2xl flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-charcoal" />
                    </div>
                    {cert.credentialUrl && cert.credentialUrl !== '#' && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-soft-gray/50 text-charcoal hover:bg-charcoal hover:text-off-white transition-all"
                        aria-label="View Credential"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="font-grotesk text-xl font-bold text-charcoal mb-2 group-hover:text-muted-gray transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-gray mb-4">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal/5 flex justify-between items-center text-xs">
                  <span className="font-mono text-muted-gray">{cert.date}</span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-500/20">
                    Verified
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
