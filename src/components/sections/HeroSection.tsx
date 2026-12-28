import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '@/data/portfolio'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredCharIndex, setHoveredCharIndex] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scrollY = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  // Down-to-Up Opening Animation Variants (noth.in / fluid-react style)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const slideUpVariant = {
    hidden: { y: '130%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  }

  const titleSlideUpVariant = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 1.3,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  }

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between bg-white text-black px-6 sm:px-12 py-8 select-none overflow-hidden"
    >
      <motion.div
        style={{ opacity: scrollOpacity, y: scrollY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full h-full flex flex-col justify-between min-h-[90vh]"
      >
        {/* Top Navigation Header Bar */}
        <div className="w-full flex items-center justify-between pt-2">
          {/* Top Left Logo & Tagline */}
          <div className="overflow-hidden">
            <motion.div variants={slideUpVariant} className="flex items-center gap-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="font-grotesk font-bold text-xl sm:text-2xl text-black tracking-tight flex items-center"
              >
                RASHTRA<span className="text-xs align-top ml-0.5 font-sans">®</span>
              </a>
              <span className="hidden md:inline-block text-xs font-mono text-black/40">|</span>
              <span className="hidden md:inline-block font-mono text-xs text-black/70">
                Not a style, a perspective.
              </span>
            </motion.div>
          </div>

          {/* Top Right Navigation Links */}
          <div className="overflow-hidden">
            <motion.div variants={slideUpVariant} className="flex items-center gap-4 sm:gap-8">
              <button
                onClick={() => scrollToSection('#projects')}
                className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-black uppercase hover:opacity-60 transition-opacity flex items-center gap-1 bg-transparent border-none cursor-pointer"
              >
                <span>WORKS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => scrollToSection('#about')}
                className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-black uppercase hover:opacity-60 transition-opacity flex items-center gap-1 bg-transparent border-none cursor-pointer"
              >
                <span>ABOUT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => scrollToSection('#experience')}
                className="hidden sm:flex font-mono text-xs sm:text-sm font-semibold tracking-wider text-black uppercase hover:opacity-60 transition-opacity items-center gap-1 bg-transparent border-none cursor-pointer"
              >
                <span>UPDATES</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-4 sm:px-5 py-1.5 sm:py-2 border border-black/30 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-wider text-black uppercase hover:bg-black hover:text-white transition-all flex items-center gap-1.5 bg-transparent cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Center Giant Title */}
        <div
          onMouseLeave={() => setHoveredCharIndex(null)}
          className="relative w-full my-auto py-8 flex items-center justify-center overflow-hidden cursor-pointer group rounded-3xl min-h-[340px] sm:min-h-[440px]"
        >
          <motion.h1
            variants={titleSlideUpVariant}
            className="relative z-10 font-grotesk font-black text-black uppercase text-[22vw] sm:text-[23vw] leading-[0.82] tracking-tighter text-center w-full select-none flex items-center justify-center transform scale-x-105 sm:scale-x-100 drop-shadow-sm"
          >
            {'RASHTRA'.split('').map((char, idx) => (
              <motion.span
                key={idx}
                onMouseEnter={() => setHoveredCharIndex(idx)}
                animate={{
                  scale: hoveredCharIndex === idx ? 1.06 : 1,
                  y: hoveredCharIndex === idx ? -10 : 0,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                className="inline-block transition-colors duration-200 text-black hover:text-black"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Bottom Footer Bar */}
        <div className="overflow-hidden w-full">
          <motion.div
            variants={slideUpVariant}
            className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-t border-black/10 pt-4 font-mono text-xs sm:text-sm text-black"
          >
            {/* Bottom Left Tagline */}
            <div className="flex items-center gap-2 max-w-xl text-left tracking-tight">
              <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse shrink-0" />
              <span>
                A MULTI-AWARDED INTERACTIVE DIGITAL STUDIO CRAFTING IMMERSIVE EXPERIENCES & FULL-STACK SOLUTIONS
              </span>
            </div>

            {/* Bottom Right Scroll Indicator & Social Links */}
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3 text-xs font-black tracking-wider uppercase">
                {socialLinks.map((link, idx) => (
                  <span key={link.name} className="flex items-center gap-3">
                    <a
                      href={link.url}
                      target={link.url.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="hover:underline transition-all"
                    >
                      {link.name}
                    </a>
                    {idx < socialLinks.length - 1 && <span className="text-black/30">/</span>}
                  </span>
                ))}
              </div>

              <div
                onClick={() => scrollToSection('#projects')}
                className="flex items-center gap-2 cursor-pointer font-semibold uppercase hover:opacity-75 transition-opacity"
              >
                <span>SCROLL TO EXPLORE</span>
                <span className="text-base animate-bounce">↓</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}