import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useMotionTemplate,
} from 'framer-motion'
import { ArrowRight, Box } from 'lucide-react'
import { coursework } from '@/data/portfolio'
import { assetUrl } from '@/lib/utils'

/**
 * Belgrade Arbor Design-inspired pinned scroll showcase:
 * - Single sticky 100svh stage across a tall scroll wrapper
 * - Dual beveled SVG-clipped photo pair physically slides horizontally RIGHT -> LEFT on scroll
 *   while swapping visual scale hierarchy and cross-fading images
 * - Screen 01 (Text Left, Photos Right) -> Screen 02 (Photos Left, Text Right) -> Screen 03 (Full Display Chapter)
 * - Harmonized strictly in our monochrome white/black editorial theme
 */

const FRAME_1_PATH =
  'M 95 24 C 102 8 118 0 136 0 L 420 12 C 442 13 456 32 452 54 L 408 492 C 405 514 388 530 366 532 L 58 496 C 36 493 20 474 24 452 L 95 24 Z'

const FRAME_2_PATH =
  'M 28 24 C 30 8 44 0 60 2 L 320 48 C 338 51 350 66 349 84 L 336 334 C 335 352 320 366 302 365 L 44 352 C 26 351 12 336 14 318 L 28 24 Z'

export function AboutSection() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [stepLabel, setStepLabel] = useState<'01' | '02' | '03'>('01')

  const { scrollYProgress } = useScroll({
    target: scrollerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v < 0.36) setStepLabel('01')
    else if (v < 0.72) setStepLabel('02')
    else setStepLabel('03')
  })

  // Ambient shadow rotation mimicking Belgrade Arbor's subtle sunlit canopy layer
  const shadowRotate = useTransform(scrollYProgress, [0, 1], [-6, 12])

  // Horizontal slide of the entire dual-photo wrapper: right half (0%) -> left half (-100% of its own width = opposite column!)
  const morphX = useTransform(scrollYProgress, [0.18, 0.48], ['0%', '-100%'])
  const morphOpacity = useTransform(scrollYProgress, [0.68, 0.79], [1, 0])
  const morphScale = useTransform(scrollYProgress, [0.68, 0.79], [1, 1.04])
  const morphBlurPx = useTransform(scrollYProgress, [0.68, 0.79], [0, 6])
  const morphFilter = useMotionTemplate`blur(${morphBlurPx}px)`

  // Dual-frame scale & position hierarchy swap (Frame 1 shrinks upper-right, Frame 2 expands lower-left)
  const f1Scale = useTransform(scrollYProgress, [0.18, 0.48], [1, 0.54])
  const f1X = useTransform(scrollYProgress, [0.18, 0.48], ['0%', '4%'])
  const f1Y = useTransform(scrollYProgress, [0.18, 0.48], ['0%', '-12%'])
  const f1ImgAOpacity = useTransform(scrollYProgress, [0.22, 0.42], [1, 0])
  const f1ImgBOpacity = useTransform(scrollYProgress, [0.22, 0.42], [0, 1])

  const f2Scale = useTransform(scrollYProgress, [0.18, 0.48], [0.62, 1.05])
  const f2X = useTransform(scrollYProgress, [0.18, 0.48], ['-14%', '4%'])
  const f2Y = useTransform(scrollYProgress, [0.18, 0.48], ['10%', '-2%'])
  const f2ImgAOpacity = useTransform(scrollYProgress, [0.22, 0.42], [1, 0])
  const f2ImgBOpacity = useTransform(scrollYProgress, [0.22, 0.42], [0, 1])

  // Screen 01 text (Left half)
  const s1Opacity = useTransform(scrollYProgress, [0, 0.16, 0.28], [1, 1, 0])
  const s1Y = useTransform(scrollYProgress, [0.16, 0.28], [0, -28])
  const s1BlurPx = useTransform(scrollYProgress, [0.16, 0.28], [0, 8])
  const s1Filter = useMotionTemplate`blur(${s1BlurPx}px)`

  // Screen 02 text (Right half)
  const s2Opacity = useTransform(scrollYProgress, [0.40, 0.50, 0.66, 0.76], [0, 1, 1, 0])
  const s2Y = useTransform(scrollYProgress, [0.40, 0.50, 0.66, 0.76], [30, 0, 0, -28])
  const s2BlurPx = useTransform(scrollYProgress, [0.40, 0.50, 0.66, 0.76], [8, 0, 0, 8])
  const s2Filter = useMotionTemplate`blur(${s2BlurPx}px)`

  // Screen 03 full-width chapter statement
  const s3Opacity = useTransform(scrollYProgress, [0.76, 0.86, 1], [0, 1, 1])
  const s3Y = useTransform(scrollYProgress, [0.76, 0.86], [36, 0])
  const s3BlurPx = useTransform(scrollYProgress, [0.76, 0.86], [10, 0])
  const s3Filter = useMotionTemplate`blur(${s3BlurPx}px)`

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="relative w-full bg-[#FFFFFF] text-[#000000]">
      {/* ---------------- DESKTOP: Exact Belgrade Arbor Pinned Scroll-Swap Showcase ---------------- */}
      <div ref={scrollerRef} className="hidden md:block relative w-full h-[380svh]">
        <div className="sticky top-0 left-0 w-full h-[100svh] min-h-[640px] overflow-hidden flex items-center bg-[#FFFFFF]">
          {/* Subtle architectural sunlit diagonal shadow wash */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: shadowRotate }}
            className="pointer-events-none absolute -top-24 -right-24 w-[65vw] h-[130vh] bg-gradient-to-bl from-black/[0.045] via-transparent to-transparent origin-top-right"
          />

          <div className="relative w-full max-w-[1440px] h-full mx-auto px-8 lg:px-16">
            {/* Dual Beveled SVG-Clipped Photo Pair (physically slides RIGHT half -> LEFT half!) */}
            <motion.div
              style={{
                x: morphX,
                opacity: morphOpacity,
                scale: morphScale,
                filter: morphFilter,
              }}
              className="pointer-events-none absolute top-0 bottom-0 right-8 lg:right-16 w-[calc(50%-2rem)] lg:w-[calc(50%-4rem)] will-change-transform z-10 flex items-center justify-center"
            >
              <div className="relative w-full max-w-[540px] h-[74svh] max-h-[680px]">
                {/* Frame 1 (Large upper-right -> shrinks upper-right, cross-fades Portrait -> Sagar CSC) */}
                <motion.div
                  style={{ scale: f1Scale, x: f1X, y: f1Y }}
                  className="absolute top-[2%] right-0 w-[82%] max-w-[430px] aspect-[460/540] origin-top-right will-change-transform"
                >
                  <svg viewBox="0 0 460 540" className="w-full h-full overflow-visible">
                    <defs>
                      <clipPath id="aboutMorphClip1" clipPathUnits="userSpaceOnUse">
                        <path d={FRAME_1_PATH} />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#aboutMorphClip1)">
                      <motion.image
                        href={assetUrl('rashtra-portrait.jpg')}
                        width="460"
                        height="540"
                        preserveAspectRatio="xMidYMin slice"
                        style={{ opacity: f1ImgAOpacity }}
                        className="grayscale contrast-105"
                      />
                      <motion.image
                        href={assetUrl('projects/shiv-csc.jpg')}
                        width="460"
                        height="540"
                        preserveAspectRatio="xMidYMid slice"
                        style={{ opacity: f1ImgBOpacity }}
                      />
                    </g>
                  </svg>
                </motion.div>

                {/* Frame 2 (Small lower-left -> expands lower-left, cross-fades RepoScope -> Refokus Clone) */}
                <motion.div
                  style={{ scale: f2Scale, x: f2X, y: f2Y }}
                  className="absolute bottom-[4%] left-[-4%] w-[68%] max-w-[360px] aspect-[360/375] origin-bottom-left will-change-transform"
                >
                  <svg viewBox="0 0 360 375" className="w-full h-full overflow-visible">
                    <defs>
                      <clipPath id="aboutMorphClip2" clipPathUnits="userSpaceOnUse">
                        <path d={FRAME_2_PATH} />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#aboutMorphClip2)">
                      <motion.image
                        href={assetUrl('projects/reposcope.jpg')}
                        width="360"
                        height="375"
                        preserveAspectRatio="xMidYMid slice"
                        style={{ opacity: f2ImgAOpacity }}
                      />
                      <motion.image
                        href={assetUrl('projects/campus-bites.jpg')}
                        width="360"
                        height="375"
                        preserveAspectRatio="xMidYMid slice"
                        style={{ opacity: f2ImgBOpacity }}
                      />
                    </g>
                  </svg>
                </motion.div>
              </div>
            </motion.div>

            {/* SCREEN 01 — Text Left, Photos Right */}
            <motion.div
              style={{ opacity: s1Opacity, y: s1Y, filter: s1Filter }}
              className={`absolute inset-y-0 left-8 lg:left-16 w-[44%] flex flex-col justify-center z-20 will-change-transform ${
                stepLabel === '01' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-black/55 mb-6">
                RASHTRA BHUSHAN KUMAR · ECE &apos;27
              </p>
              <h2 className="font-serif font-normal text-[clamp(2.25rem,3.6vw,3.4rem)] leading-[1.08] tracking-[-0.01em] text-black mb-10">
                Full-stack developer building live React, FastAPI &amp; Node.js apps — blending clean architecture, WebGL motion, and embedded systems.
              </h2>
              <div>
                <button
                  type="button"
                  onClick={() => scrollTo('#projects')}
                  className="group inline-flex items-center justify-between gap-6 h-14 min-w-[230px] px-6 rounded-full border border-black/30 bg-transparent text-black font-mono text-xs uppercase tracking-[0.12em] hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-pointer"
                >
                  <span>Explore Projects</span>
                  <Box className="w-5 h-5 stroke-[1.25] transition-transform duration-300 group-hover:rotate-12" />
                </button>
              </div>
            </motion.div>

            {/* SCREEN 02 — Photos Docked Left, Text Right */}
            <motion.div
              style={{ opacity: s2Opacity, y: s2Y, filter: s2Filter }}
              className={`absolute inset-y-0 right-8 lg:right-16 w-[44%] flex flex-col justify-center z-20 will-change-transform ${
                stepLabel === '02' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-black/50 mb-6">
                SYSTEMS THAT SHIP
              </p>
              <h2 className="font-serif font-normal text-[clamp(2.25rem,3.6vw,3.4rem)] leading-[1.08] tracking-[-0.01em] text-black mb-10">
                Engineering products end-to-end — from evidence-driven AI agents and scalable APIs to active open-source contributions across GSSoC &amp; WoCS 2026.
              </h2>
              <div>
                <button
                  type="button"
                  onClick={() => scrollTo('#resume')}
                  className="group inline-flex items-center justify-between gap-6 h-14 min-w-[230px] px-6 rounded-full border border-black/30 bg-transparent text-black font-mono text-xs uppercase tracking-[0.12em] hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-pointer"
                >
                  <span>View Resume</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>

            {/* SCREEN 03 — Full-Width Editorial Display Chapter */}
            <motion.div
              style={{ opacity: s3Opacity, y: s3Y, filter: s3Filter }}
              className={`absolute inset-x-8 lg:inset-x-16 inset-y-0 flex flex-col justify-center z-20 will-change-transform ${
                stepLabel === '03' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <h2 className="font-serif font-normal uppercase text-[clamp(3.6rem,8.4vw,7.75rem)] leading-[0.94] tracking-[-0.02em] text-black max-w-6xl">
                A New Chapter in Full-Stack Craft
              </h2>
              <div className="mt-10 lg:mt-12 grid lg:grid-cols-12">
                <div
                className={`lg:col-start-8 lg:col-span-5 space-y-6 ${
                  stepLabel === '03' ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                  <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                    Final-year B.Tech ECE undergraduate at SPNREC Araria (CGPA 7.18). Core coursework spanning{' '}
                    {coursework.slice(0, 4).join(', ')}.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo('#projects')}
                    className="fa-link inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black bg-transparent border-none cursor-pointer p-0"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Bottom-Left Thin Scroll Progress Bar + Live Step Counter (01 / 02 / 03) */}
            <div className="absolute bottom-10 lg:bottom-14 left-8 lg:left-16 z-30 flex items-center gap-4">
              <div className="relative w-48 lg:w-64 h-[1px] bg-black/15 overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="absolute inset-0 bg-black origin-left"
                />
              </div>
              <span className="font-mono text-xs text-black/55 tabular-nums">{stepLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- MOBILE: Clean Alternating Stacked Showcase ---------------- */}
      <div className="md:hidden px-6 py-20 space-y-16">
        <div className="space-y-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/55">
            RASHTRA BHUSHAN KUMAR · ECE &apos;27
          </p>
          <div className="aspect-[4/4.5] w-full overflow-hidden bg-[#F2F2F2]">
            <img
              src={assetUrl('rashtra-portrait.jpg')}
              alt="Rashtra Bhushan Kumar"
              className="w-full h-full object-cover object-top grayscale contrast-105"
            />
          </div>
          <h2 className="font-serif text-3xl leading-[1.12] text-black">
            Full-stack developer building live React, FastAPI &amp; Node.js apps — blending clean architecture, WebGL motion, and embedded systems.
          </h2>
          <button
            type="button"
            onClick={() => scrollTo('#projects')}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-black/30 font-mono text-[11px] uppercase tracking-[0.12em] text-black bg-transparent"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-6 pt-12 border-t border-black/10">
          <div className="grid grid-cols-2 gap-3">
            <img
              src={assetUrl('projects/reposcope.jpg')}
              alt="RepoScope"
              className="w-full aspect-[4/3] object-cover"
            />
            <img
              src={assetUrl('projects/shiv-csc.jpg')}
              alt="Sagar CSC"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <h2 className="font-serif text-3xl leading-[1.12] text-black">
            Engineering products end-to-end — from evidence-driven AI agents and scalable APIs to open-source work across GSSoC &amp; WoCS 2026.
          </h2>
          <button
            type="button"
            onClick={() => scrollTo('#resume')}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-black/30 font-mono text-[11px] uppercase tracking-[0.12em] text-black bg-transparent"
          >
            <span>View Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
