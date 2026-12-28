import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from '@/components/ui/TextReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Mail, ArrowUpRight, Github, Globe } from 'lucide-react'

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-32 px-6 lg:px-12 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto text-center">
        <TextReveal>
          <span className="text-xs font-medium tracking-widest uppercase text-muted-gray mb-4 block">
            Get In Touch
          </span>
        </TextReveal>
        <TextReveal delay={0.1}>
          <h2 className="font-grotesk text-4xl sm:text-6xl lg:text-7xl font-bold text-charcoal leading-tight mb-8">
            Let&apos;s Build Something
            <br />
            Extraordinary Together
          </h2>
        </TextReveal>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-muted-gray max-w-2xl mx-auto mb-12"
        >
          Whether you have a project idea, open-source opportunity, or just want to discuss full-stack & embedded tech, feel free to drop a message!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mb-16"
        >
          <MagneticButton className="px-10 py-5 bg-charcoal text-off-white rounded-full font-medium text-lg hover:bg-deep-charcoal transition-all shadow-xl shadow-charcoal/10 flex items-center gap-3">
            <Mail className="w-5 h-5" />
            <a href="mailto:krashtrabhushan@gmail.com">krashtrabhushan@gmail.com</a>
          </MagneticButton>
        </motion.div>

        <div className="flex justify-center gap-6 flex-wrap">
          {[
            { label: 'GitHub', url: 'https://github.com/Rashtra03', icon: Github },
            { label: 'Portfolio', url: 'https://rashtrab.vercel.app', icon: Globe },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-charcoal/10 text-sm font-medium text-charcoal hover:bg-charcoal hover:text-off-white transition-all"
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
