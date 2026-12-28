import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { experiences, educationList, certificationsList } from '@/data/portfolio'

type TabId = '01' | '02' | '03'

const tabs: { id: TabId; label: string; anchor: string }[] = [
  { id: '01', label: 'Experience', anchor: 'experience' },
  { id: '02', label: 'Education', anchor: 'education' },
  { id: '03', label: 'Certifications', anchor: 'certifications' },
]

export function JourneySection() {
  const [activeTab, setActiveTab] = useState<TabId>('01')

  return (
    <section
      id="experience"
      className="relative w-full bg-[#E8E8E3] text-[#000000] px-6 sm:px-10 lg:px-12 py-24 sm:py-32"
    >
      {/* Hidden anchor helpers for deep links */}
      <span id="education" className="sr-only" aria-hidden="true" />
      <span id="certifications" className="sr-only" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-extrabold text-[clamp(4rem,13vw,11rem)] leading-[0.82] tracking-[-0.04em] text-black"
          >
            Journey
          </motion.h2>
          <p className="font-display text-lg sm:text-xl font-medium text-black/80">
            2019 — 2027
          </p>
        </div>

        {/* FineActs Band 4 (Journal) numbered tab strip above 1px solid #000000 rule */}
        <div
          role="tablist"
          aria-label="Career journey sections"
          className="flex flex-wrap items-center justify-between gap-6 border-b border-black pb-4 mb-8"
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className="inline-flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
                >
                  <span
                    aria-hidden="true"
                    className={`rounded-full bg-black transition-all duration-300 ${
                      isActive ? 'w-2.5 h-2.5 opacity-100 scale-100' : 'w-0 h-0 opacity-0 scale-0'
                    }`}
                  />
                  <span
                    className={`font-display font-bold text-lg sm:text-2xl tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-black' : 'text-black/40 hover:text-black/75'
                    }`}
                  >
                    {tab.id}{' '}
                    <span className="font-medium text-sm sm:text-base ml-1">
                      {tab.label}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/70">
            Select tab to inspect
          </span>
        </div>

        {/* Active Panel */}
        <AnimatePresence mode="wait">
          {activeTab === '01' && (
            <motion.div
              key="exp"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="divide-y divide-black/25"
            >
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-start justify-between gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-black/70">
                    <span>{exp.period}</span>
                    <span className="text-black/50">{exp.type}</span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-black">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-medium text-black/75 mt-1">{exp.role}</p>
                  </div>
                  <p className="lg:col-span-5 text-sm sm:text-[15px] text-black/80 leading-relaxed">
                    {exp.description}
                  </p>
                </article>
              ))}
            </motion.div>
          )}

          {activeTab === '02' && (
            <motion.div
              key="edu"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="divide-y divide-black/25"
            >
              {educationList.map((edu) => (
                <article
                  key={edu.id}
                  className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-start justify-between gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-black/70">
                    <span>{edu.period}</span>
                    {edu.score && <span className="text-black font-semibold">{edu.score}</span>}
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-black">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-black/75 mt-1">{edu.institution}</p>
                  </div>
                  <p className="lg:col-span-4 text-sm sm:text-[15px] text-black/80 leading-relaxed">
                    {edu.description}
                  </p>
                </article>
              ))}
            </motion.div>
          )}

          {activeTab === '03' && (
            <motion.div
              key="cert"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/25"
            >
              {certificationsList.map((cert) => {
                const hasUrl = Boolean(cert.credentialUrl && cert.credentialUrl !== '#')
                return (
                  <div
                    key={cert.id}
                    className="p-7 sm:p-8 border-r border-b border-black/25 flex flex-col justify-between gap-6 hover:bg-black/5 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/60">
                          {cert.date}
                        </span>
                        {hasUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${cert.title}`}
                            className="text-black hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-xl leading-snug text-black">
                        {cert.title}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-black/75">{cert.issuer}</p>
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
