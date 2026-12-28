import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { projects } from '@/data/portfolio'
import type { Project } from '@/types'
import { WaveProjectsCanvas } from '@/components/projects/WaveProjectsCanvas'
import { ProjectDetailSheet } from '@/components/projects/ProjectDetailSheet'

type ViewMode = 'featured' | 'full'

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollProgressRef = useRef(0)
  const fullStageRef = useRef<HTMLDivElement>(null)

  const [viewMode, setViewMode] = useState<ViewMode>('featured')
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null)
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 })

  // Native vertical scrolling drives the horizontal 3D wave ribbon smoothly from project 1 → 6
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest
  })

  const handleFullMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = fullStageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPreviewPos({
      x: (e.clientX - rect.left - rect.width * 0.5) * 0.28,
      y: (e.clientY - rect.top - rect.height * 0.5) * 0.22,
    })
  }

  const activeProject = projects[activeIndex] ?? projects[0]

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative w-full bg-[#000000] text-white select-none ${
        viewMode === 'featured' ? 'h-[410svh]' : 'h-[100svh]'
      }`}
      aria-label="Selected projects"
    >
      {/* Sticky full-viewport stage (stays locked while vertical scroll glides horizontally) */}
      <div className="sticky top-0 w-full h-[100svh] min-h-[600px] overflow-hidden bg-black">
        {/* ---------------- FEATURED: 3D Wave Ribbon Carousel ---------------- */}
        <AnimatePresence mode="wait">
          {viewMode === 'featured' ? (
            <motion.div
              key="featured"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38 }}
              className="absolute inset-0"
            >
              <WaveProjectsCanvas
                projects={projects}
                scrollProgressRef={scrollProgressRef}
                onSelectProject={setSelectedProject}
                onActiveChange={setActiveIndex}
              />

              {/* Screen-reader accessible list of project triggers */}
              <div className="sr-only">
                {projects.map((p) => (
                  <button key={p.id} type="button" onClick={() => setSelectedProject(p)}>
                    Open {p.title} — {p.subtitle}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            /* ---------------- FULL: Centered Index Cloud + Floating Preview ---------------- */
            <motion.div
              key="full"
              ref={fullStageRef}
              onMouseMove={handleFullMouseMove}
              onMouseLeave={() => setHoveredProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              className="absolute inset-0 flex items-center justify-center px-6 sm:px-12 overflow-hidden"
            >
              {/* Floating rounded hover preview card positioned behind the hovered title */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    key={hoveredProject.id}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: previewPos.x,
                      y: previewPos.y,
                    }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      opacity: { duration: 0.22 },
                      scale: { duration: 0.32, ease: [0.23, 1, 0.32, 1] },
                      x: { type: 'spring', stiffness: 120, damping: 20, mass: 0.6 },
                      y: { type: 'spring', stiffness: 120, damping: 20, mass: 0.6 },
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0 w-[260px] sm:w-[340px] lg:w-[400px] aspect-[16/10] rounded-[20px] overflow-hidden shadow-2xl shadow-black/70"
                  >
                    <img
                      src={hoveredProject.image}
                      alt=""
                      className="w-full h-full object-cover brightness-90"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Centered dot-separated typographic index (exact jesperlandberg.com/full layout) */}
              <div className="relative z-10 max-w-[920px] flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-3 text-center">
                {projects.map((project, idx) => {
                  const isHovered = hoveredProject?.id === project.id
                  const isDimmed = hoveredProject !== null && !isHovered

                  return (
                    <span key={project.id} className="inline-flex items-center gap-4 sm:gap-6">
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredProject(project)}
                        onFocus={() => setHoveredProject(project)}
                        onBlur={() => setHoveredProject(null)}
                        onClick={() => setSelectedProject(project)}
                        className={`font-grotesk text-2xl sm:text-4xl lg:text-[44px] font-normal leading-[1.2] tracking-[-0.025em] bg-transparent border-none cursor-pointer transition-opacity duration-300 ${
                          isDimmed ? 'text-white/25' : 'text-white'
                        }`}
                      >
                        {project.title}
                      </button>
                      {idx < projects.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`text-xl sm:text-2xl transition-opacity duration-300 ${
                            isDimmed ? 'text-white/15' : 'text-white/55'
                          }`}
                        >
                          ·
                        </span>
                      )}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------------- Minimal Corner Chrome (no arrows, clear of fixed nav) ---------------- */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-6 sm:px-12 lg:px-20 pb-8 sm:pb-10">
          {/* Bottom bar */}
          <div className="flex items-center justify-between gap-4">
            {/* FEATURED / FULL switch */}
            <nav
              aria-label="Project views"
              className="pointer-events-auto flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em]"
            >
              <button
                type="button"
                onClick={() => {
                  setViewMode('featured')
                  setHoveredProject(null)
                }}
                className={`bg-transparent border-none cursor-pointer transition-opacity p-0 ${
                  viewMode === 'featured' ? 'text-white opacity-100' : 'text-white opacity-45 hover:opacity-75'
                }`}
              >
                FEATURED
              </button>
              <span className="text-white/35" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => {
                  setViewMode('full')
                  sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`bg-transparent border-none cursor-pointer transition-opacity p-0 ${
                  viewMode === 'full' ? 'text-white opacity-100' : 'text-white opacity-45 hover:opacity-75'
                }`}
              >
                FULL
              </button>
            </nav>

            {/* Bottom-right minimal project counter + open trigger */}
            <div className="flex items-center gap-4">
              {viewMode === 'featured' && activeProject ? (
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="pointer-events-auto font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0"
                >
                  {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} — {activeProject.title}
                </button>
              ) : (
                <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                  {String(projects.length).padStart(2, '0')} PROJECTS
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- White Rounded Project Detail Sheet ---------------- */}
      <ProjectDetailSheet
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
