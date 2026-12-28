import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '@/types'

interface ProjectDetailSheetProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDetailSheet({ project, onClose }: ProjectDetailSheetProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    if (!project) return
    setScrollProgress(0)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setScrollProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0)
  }

  const hasLink = Boolean(project?.link && project.link !== '#')

  // Progress ring math (matches Jesper Landberg's bottom-left circular scroll ring)
  const radius = 12
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference * (1 - scrollProgress)

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 lg:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-sheet-title"
        >
          {/* Dimmed backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* White rounded sheet (exact visual style of jesperlandberg.com /projects/<slug>) */}
          <motion.div
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-[1340px] h-[92svh] bg-white text-black rounded-[20px] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Top-right circular black close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-30 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer border-none"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Editorial Column */}
            <div className="lg:w-[40%] shrink-0 p-7 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/[0.06]">
              <div className="space-y-6 pr-12 lg:pr-4">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-black/45">
                    0{project.id} / {project.category}
                  </p>
                  <h2
                    id="project-sheet-title"
                    className="font-grotesk text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.05] tracking-[-0.03em] text-black"
                  >
                    {project.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-black/75 max-w-sm">
                  {project.description}
                </p>

                {/* External link circular button + Repo link + Year pill */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {hasLink && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live ${project.title}`}
                      title="Open Live Site"
                      className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full border border-black/20 text-black hover:bg-black hover:text-white transition-colors font-mono text-[11px] font-medium"
                    >
                      GitHub ↗
                    </a>
                  )}
                  <span className="px-3.5 py-1.5 rounded-full bg-[#eeeeee] text-black/80 font-mono text-[11px] font-medium">
                    {project.year}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#f5f5f4] text-black/65 font-mono text-[11px]">
                    {project.role}
                  </span>
                </div>
              </div>

              {/* Bottom scroll progress indicator ring */}
              <div className="hidden lg:flex items-center gap-3 pt-8">
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                  <circle
                    cx="16"
                    cy="16"
                    r={radius}
                    fill="none"
                    stroke="rgba(0,0,0,0.12)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r={radius}
                    fill="none"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    strokeLinecap="round"
                    transform="rotate(-90 16 16)"
                  />
                </svg>
                <span className="font-mono text-[11px] uppercase tracking-widest text-black/40">
                  Scroll case study
                </span>
              </div>
            </div>

            {/* Right Scrollable Showcase Column */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto p-6 sm:p-10 lg:p-12 space-y-8 bg-white"
            >
              {/* Primary Hero Artwork */}
              <div className="rounded-[14px] overflow-hidden bg-neutral-100 aspect-[16/10] shadow-sm">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Project Highlights Grid */}
              <div className="rounded-[14px] bg-[#f6f6f5] p-6 sm:p-8 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
                  Key Highlights
                </p>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {project.highlights.map((item, i) => (
                    <div
                      key={item}
                      className="rounded-xl bg-white p-4 border border-black/[0.05] flex items-center gap-3"
                    >
                      <span className="font-mono text-[11px] text-black/35">0{i + 1}</span>
                      <span className="font-grotesk text-sm font-medium text-black">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture / Tech Stack Band */}
              <div className="rounded-[14px] bg-black text-white p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                    Stack &amp; Architecture
                  </p>
                  <span className="font-mono text-[11px] text-white/40">{project.subtitle}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.06] font-mono text-xs text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                {(hasLink || project.repoUrl) && (
                  <div className="pt-3 flex flex-wrap gap-3">
                    {hasLink && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white font-mono text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
