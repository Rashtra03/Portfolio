import { useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

const impactStats = [
  { id: 'projects', label: 'Projects', value: '7+', detail: 'Live web platforms, agentic AI tools (RepoScope), and ML prototypes.' },
  { id: 'years', label: 'Years Coding', value: '3+', detail: 'Consistent engineering across frontend, FastAPI/Node backends, and embedded systems.' },
  { id: 'certs', label: 'Certifications', value: '6+', detail: 'Verified credentials from Google, HackerRank, InternBee (AICTE), and Cisco.' },
  { id: 'internships', label: 'Internships', value: '4', detail: 'SBPDCL, InternBee Trainings, ISA Summer School, and Invigo Infotech.' },
  { id: 'score', label: 'Assessment', value: '98%', detail: 'Final assessment score during AICTE-approved Embedded Systems training.' },
]

export function StatsSection() {
  const scrollerRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: scrollerRef,
    offset: ['start start', 'end end'],
  })

  // Pin and step cleanly from Projects (0) -> Years Coding (1) -> ... -> Assessment (4),
  // then naturally unpin straight into the Stack section below.
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest))
    const nextIdx = Math.floor(clamped * impactStats.length)
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  const active = impactStats[activeIndex] ?? impactStats[0]

  const jumpToIndex = (idx: number) => {
    setActiveIndex(idx)
    const el = scrollerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sectionTop = window.scrollY + rect.top
    const scrollable = el.offsetHeight - window.innerHeight
    if (scrollable > 0) {
      const targetProgress = (idx + 0.5) / impactStats.length
      window.scrollTo({ top: sectionTop + scrollable * targetProgress, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="stats"
      ref={scrollerRef}
      className="relative w-full h-[340svh] bg-[#F4F4F1] text-[#000000]"
      aria-label="Key statistics"
    >
      {/* Sticky Full-Viewport Stage — holds in place while scrolling through all 5 stats */}
      <div className="sticky top-0 left-0 w-full h-[100svh] min-h-[620px] flex items-center overflow-hidden bg-[#F4F4F1] px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1440px] w-full mx-auto">
          {/* Top editorial title */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <h2 className="font-display font-extrabold text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.82] tracking-[-0.04em] text-black">
              Stats
            </h2>
            <p className="font-display text-base sm:text-xl font-medium text-black/80">
              Been busy building.
            </p>
          </div>

          {/* 1px solid #000000 horizontal rules framing scroll-synced stat switcher */}
          <div className="border-t border-b border-black py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <ul className="lg:col-span-5 space-y-2 sm:space-y-3">
              {impactStats.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      className="flex items-center text-left bg-transparent border-none cursor-pointer p-0"
                    >
                      <span
                        aria-hidden="true"
                        className={`rounded-full bg-black shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-100 mr-3.5 scale-100'
                            : 'w-0 h-0 opacity-0 mr-0 scale-0'
                        }`}
                      />
                      <span
                        className={`font-display font-bold text-2xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-[-0.03em] transition-colors duration-250 ${
                          isActive ? 'text-black' : 'text-black/20 hover:text-black/55'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="lg:col-span-7 flex flex-col lg:items-end justify-center min-h-[150px] sm:min-h-[220px]">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
                className="lg:text-right"
              >
                <div className="font-display font-extrabold text-[clamp(4.5rem,17vw,14rem)] leading-[0.82] tracking-[-0.05em] text-black">
                  {active.value}
                </div>
                <p className="mt-4 text-sm sm:text-base font-medium text-black/80 max-w-md lg:ml-auto">
                  {active.detail}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Subtle scroll progress hairline + step indicator */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-44 sm:w-64 h-[1px] bg-black/15 overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="absolute inset-0 bg-black origin-left"
                />
              </div>
              <span className="font-mono text-[11px] text-black/60 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(impactStats.length).padStart(2, '0')}
              </span>
            </div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-black/45">
              {activeIndex < impactStats.length - 1 ? 'Scroll for next stat' : 'Continue scrolling ↓'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
