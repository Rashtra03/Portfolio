import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, ArrowDown, MapPin, Globe, BadgeCheck } from 'lucide-react'
import { socialLinks } from '@/data/portfolio'
import { FluidCursor } from '@/components/ui/FluidCursor'

const HERO_WORD = 'RASHTRA'

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const titleWrapRef = useRef<HTMLDivElement>(null)
  const charRefs = useRef<(HTMLSpanElement | null)[]>([])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const scrollY = useTransform(scrollYProgress, [0, 0.65], [0, 80])
  const titleScale = useTransform(scrollYProgress, [0, 0.65], [1, 0.94])

  // Continuous silky pointer-proximity spring wave across ALL characters of RASHTRA
  useEffect(() => {
    const titleWrap = titleWrapRef.current
    if (!titleWrap) return

    const count = HERO_WORD.length
    const state = Array.from({ length: count }, () => ({
      y: 0,
      vy: 0,
      rotate: 0,
      vr: 0,
      scale: 1,
      vs: 0,
    }))

    let pointerX = -9999
    let pointerY = -9999
    let pointerActive = false
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointerX = e.clientX
      pointerY = e.clientY
      pointerActive = true
    }

    const onLeave = () => {
      pointerActive = false
      pointerX = -9999
      pointerY = -9999
    }

    const tick = () => {
      for (let i = 0; i < count; i++) {
        const el = charRefs.current[i]
        if (!el) continue
        const s = state[i]

        let targetY = 0
        let targetR = 0
        let targetS = 1

        if (pointerActive) {
          const rect = el.getBoundingClientRect()
          const cx = rect.left + rect.width * 0.5
          const cy = rect.top + rect.height * 0.5
          const dx = pointerX - cx
          const dy = pointerY - cy
          const dist = Math.hypot(dx, dy)
          const radius = rect.width * 2.1

          if (dist < radius) {
            const influence = Math.pow(1 - dist / radius, 1.65)
            // Smooth upward/downward push with subtle tilt away from cursor
            targetY = -28 * influence + (dy / Math.max(rect.height, 1)) * 12 * influence
            targetR = (-dx / radius) * 11 * influence
            targetS = 1 + 0.085 * influence
          }
        }

        // Critically-damped spring integration (smooth, zero flicker)
        const stiffness = 0.14
        const damping = 0.76
        s.vy = (s.vy + (targetY - s.y) * stiffness) * damping
        s.y += s.vy
        s.vr = (s.vr + (targetR - s.rotate) * stiffness) * damping
        s.rotate += s.vr
        s.vs = (s.vs + (targetS - s.scale) * stiffness) * damping
        s.scale += s.vs

        el.style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0) rotate(${s.rotate.toFixed(2)}deg) scale(${s.scale.toFixed(4)})`
      }
      rafId = requestAnimationFrame(tick)
    }

    titleWrap.addEventListener('pointermove', onMove)
    titleWrap.addEventListener('pointerleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      titleWrap.removeEventListener('pointermove', onMove)
      titleWrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  }

  const slideUpVariant = {
    hidden: { y: '120%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  }

  const titleSlideUpVariant = {
    hidden: { y: '108%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 1.15,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  }

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#FFFFFF] text-[#000000] px-6 sm:px-12 py-8 select-none overflow-hidden"
    >
      {/* Fluid ink simulation strictly scoped to the front page (HeroSection) */}
      <FluidCursor />

      <motion.div
        style={{ opacity: scrollOpacity, y: scrollY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full flex-1 flex flex-col justify-between min-h-[calc(100svh-4rem)]"
      >
        {/* Top Navigation Header Bar */}
        <header className="w-full flex items-center justify-between pt-1">
          <div className="overflow-hidden">
            <motion.div variants={slideUpVariant} className="flex items-center gap-4">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="font-display font-bold text-xl sm:text-2xl text-black tracking-tight flex items-center uppercase hover:opacity-65 transition-opacity"
              >
                RASHTRA<span className="text-xs align-top ml-0.5 font-sans">®</span>
              </a>
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.nav
              aria-label="Primary hero navigation"
              variants={slideUpVariant}
              className="flex items-center gap-4 sm:gap-7"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="fa-link font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] text-black uppercase bg-transparent border-none cursor-pointer flex items-center gap-1"
              >
                <span>WORKS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="fa-link font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] text-black uppercase bg-transparent border-none cursor-pointer flex items-center gap-1"
              >
                <span>ABOUT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="px-4 sm:px-5 py-1.5 sm:py-2 border border-black/30 rounded-full font-mono text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-black uppercase hover:bg-black hover:text-white transition-all flex items-center gap-1.5 bg-transparent cursor-pointer"
              >
                <span>CONTACT NOW</span>
              </button>
            </motion.nav>
          </div>
        </header>

        {/* Center Giant Interactive Title + Monochrome 3-Column Metadata Strip */}
        <div
          ref={titleWrapRef}
          className="relative w-full my-auto py-10 flex flex-col items-center justify-center"
        >
          <div className="overflow-hidden mb-3 sm:mb-4">
            <motion.p
              variants={slideUpVariant}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-black/50 text-center"
            >
              Move or click anywhere to disturb the ink
            </motion.p>
          </div>

          <motion.div style={{ scale: titleScale }} className="w-full py-6 overflow-visible">
            <motion.h1
              variants={titleSlideUpVariant}
              className="relative z-10 font-display font-bold text-black uppercase text-[20vw] sm:text-[19vw] leading-[0.86] tracking-[-0.04em] text-center w-full select-none flex items-center justify-center"
            >
              {HERO_WORD.split('').map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  ref={(el) => {
                    charRefs.current[idx] = el
                  }}
                  className="inline-block will-change-transform origin-center"
                >
                  {char}
                </span>
              ))}
            </motion.h1>
          </motion.div>

          {/* Clean Monochrome 3-Column Metadata Bar */}
          <div className="overflow-hidden w-full max-w-4xl mt-6 sm:mt-8">
            <motion.div
              variants={slideUpVariant}
              className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
            >
              <div className="flex flex-col items-center gap-1.5">
                <MapPin className="w-4 h-4 text-black/75" />
                <span className="text-black/45">BASED IN</span>
                <span className="text-black font-semibold">BIHAR, INDIA</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Globe className="w-4 h-4 text-black/75" />
                <span className="text-black/45">AVAILABLE ALL AROUND</span>
                <span className="text-black font-semibold">WORLDWIDE</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-black/75" />
                <span className="text-black/45">FULL-STACK DEVELOPER</span>
                <span className="text-black font-semibold">+ ECE UNDERGRADUATE &apos;27</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="overflow-hidden w-full">
          <motion.div
            variants={slideUpVariant}
            className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-1 border-t border-black/15 pt-4 font-mono text-[11px] text-black"
          >
            <div className="flex items-center gap-2.5 text-center sm:text-left tracking-tight uppercase">
              <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse shrink-0" />
              <span>GSSoC &apos;26 Contributor · Open for roles &amp; collaborations</span>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3 text-[11px] font-semibold tracking-wider uppercase">
                {socialLinks.map((link, idx) => (
                  <span key={link.name} className="flex items-center gap-3">
                    <a
                      href={link.url}
                      target={link.url.startsWith('http') ? '_blank' : undefined}
                      rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="hover:opacity-55 transition-opacity"
                    >
                      {link.name}
                    </a>
                    {idx < socialLinks.length - 1 && <span className="text-black/25">/</span>}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="flex items-center gap-1.5 cursor-pointer font-semibold uppercase hover:opacity-60 transition-opacity bg-transparent border-none text-black text-[11px]"
              >
                <span>SCROLL</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
