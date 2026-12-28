import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface ScrollWordProps {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}

function ScrollWord({ children, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1])
  const color = useTransform(progress, range, ['#A3A3A3', '#000000'])

  return (
    <motion.span
      style={{ opacity, color }}
      className="inline-block mr-[0.28em] transition-colors duration-150"
    >
      {children}
    </motion.span>
  )
}

function ParagraphScrollHighlight({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  })

  const words = text.split(' ')

  return (
    <p
      ref={containerRef}
      className="flex flex-wrap font-grotesk text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] tracking-tight select-none"
    >
      {words.map((word, idx) => {
        const start = idx / words.length
        const end = start + 1 / words.length
        return (
          <ScrollWord key={idx} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrollWord>
        )
      })}
    </p>
  )
}

export function AboutSection() {
  const aboutText =
    "I'm Rashtra Bhushan, a Full-Stack Developer and Electronics Engineer in Bihar, India. I bridge hardware-level thinking with modern web development—crafting high-performance web applications, real-time ML systems, and seamless digital experiences."

  return (
    <section id="about" className="py-24 sm:py-32 px-6 sm:px-12 bg-white text-black relative border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs uppercase tracking-widest text-black/50 mb-8">
          ABOUT / PERSPECTIVE
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Word-by-Word Scroll Illuminated Paragraph */}
          <div className="lg:col-span-8">
            <ParagraphScrollHighlight text={aboutText} />
          </div>

          {/* Right Side Compact Summary Card & Stats */}
          <div className="lg:col-span-4 space-y-8 pt-2">
            <p className="font-mono text-xs sm:text-sm text-black/70 leading-relaxed">
              I view software engineering less like code and more like a creative craft. The best applications happen when hardware precision meets clean, human-centered design.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-black/10">
              <div>
                <span className="font-grotesk text-3xl font-bold text-black">15+</span>
                <p className="font-mono text-xs text-black/50 mt-1 uppercase">Projects Built</p>
              </div>
              <div>
                <span className="font-grotesk text-3xl font-bold text-black">GSSoC</span>
                <p className="font-mono text-xs text-black/50 mt-1 uppercase">Contributor '26</p>
              </div>
              <div>
                <span className="font-grotesk text-3xl font-bold text-black">B.Tech</span>
                <p className="font-mono text-xs text-black/50 mt-1 uppercase">ECE SPNREC</p>
              </div>
              <div>
                <span className="font-grotesk text-3xl font-bold text-black">100%</span>
                <p className="font-mono text-xs text-black/50 mt-1 uppercase">Commitment</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 rounded-full font-mono text-xs font-semibold tracking-wider text-black uppercase hover:bg-black hover:text-white transition-all shadow-sm group"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}