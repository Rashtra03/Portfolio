import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STATUS_MESSAGES = [
  'Initializing WebGL shaders',
  'Preparing editorial canvas',
  'Loading selected works',
  'Ready to explore',
]

interface PreloaderProps {
  onComplete?: () => void
}

/**
 * Unique monochrome liquid-fill typography preloader:
 * - Outlined "RASHTRA" wordmark fills seamlessly from bottom -> top with solid white ink (00 -> 100)
 * - Synced full-width 1px progress hairline + live rotating technical status
 * - Exits with a crisp upward architectural shutter wipe revealing the live fluid Hero beneath
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)

    if (prefersReduced) {
      setProgress(100)
      const t = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow
        setDone(true)
        onComplete?.()
      }, 280)
      return () => {
        window.clearTimeout(t)
        document.body.style.overflow = prevOverflow
      }
    }

    const duration = 1850
    const start = performance.now()
    let rafId = 0
    let exitTimer: number | null = null

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // Smooth staged easing with a tiny realistic pause near 82% before snapping to 100%
      const eased =
        t < 0.72
          ? (t / 0.72) * (t / 0.72) * 0.65 + (t / 0.72) * 0.17
          : 0.82 + Math.pow((t - 0.72) / 0.28, 0.75) * 0.18
      const next = Math.min(100, Math.round(eased * 100))
      setProgress(next)

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow
          setDone(true)
          onComplete?.()
        }, 260)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (exitTimer !== null) window.clearTimeout(exitTimer)
      document.body.style.overflow = prevOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const statusIdx = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length),
  )

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[2000] bg-[#000000] text-white flex flex-col justify-between px-6 sm:px-12 py-8 select-none overflow-hidden"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Top micro header */}
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/50">
            <span>RASHTRA BHUSHAN</span>
            <span>PORTFOLIO / 2026</span>
          </div>

          {/* Centerpiece: Dual-layer liquid ink fill inside giant outlined RASHTRA wordmark */}
          <div className="relative w-full flex flex-col items-center justify-center my-auto">
            <div className="relative inline-block overflow-hidden">
              {/* Hollow outlined base layer */}
              <span
                aria-hidden="true"
                className="block font-display font-extrabold uppercase text-[15.5vw] sm:text-[14vw] leading-[0.88] tracking-[-0.04em] text-transparent"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.22)' }}
              >
                RASHTRA
              </span>

              {/* Solid white liquid-fill layer rising smoothly from bottom -> top */}
              <span
                aria-hidden="true"
                className="absolute inset-0 block font-display font-extrabold uppercase text-[15.5vw] sm:text-[14vw] leading-[0.88] tracking-[-0.04em] text-white will-change-[clip-path]"
                style={{ clipPath: `inset(${100 - progress}% 0% 0% 0%)` }}
              >
                RASHTRA
              </span>
            </div>

            {/* Razor-thin horizontal ink wave hairline synced to loading progress */}
            <div className="relative w-full max-w-4xl h-[1px] bg-white/15 mt-8 overflow-hidden">
              <div
                className="h-full bg-white transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom live status + giant tabular counter */}
          <div className="flex items-end justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0" />
              <span>{STATUS_MESSAGES[statusIdx]}</span>
            </div>

            <div className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl leading-[0.82] tracking-[-0.04em] tabular-nums text-white">
              {String(progress).padStart(2, '0')}
              <span className="text-xl sm:text-2xl font-mono text-white/40 ml-1">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
