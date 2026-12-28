import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Download, FileText, X } from 'lucide-react'
import { assetUrl } from '@/lib/utils'

const RESUME_PDF_URL = assetUrl('Rashtra_Bhushan_Resume.pdf')

export function ResumeSection() {
  const [viewerOpen, setViewerOpen] = useState(false)

  useEffect(() => {
    if (!viewerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [viewerOpen])

  return (
    <section
      id="resume"
      className="relative w-full bg-[#FFFFFF] text-[#000000] px-6 sm:px-10 lg:px-12 py-24 sm:py-32"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-extrabold text-[clamp(3.75rem,12vw,10rem)] leading-[0.82] tracking-[-0.04em] text-black"
          >
            Resume
          </motion.h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/55">
            Curriculum Vitae · Updated 2026
          </p>
        </div>

        {/* Clean Monochrome Resume Preview Card */}
        <div className="border-t border-b border-black py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait thumbnail + identity */}
          <div className="lg:col-span-4 flex items-center gap-6">
            <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-hidden bg-[#F2F2F2]">
              <img
                src={assetUrl('rashtra-portrait.jpg')}
                alt="Rashtra Bhushan Kumar"
                className="w-full h-full object-cover object-top grayscale contrast-105"
              />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight text-black">
                Rashtra Bhushan Kumar
              </h3>
              <p className="text-sm text-black/70">
                Full-Stack Developer · ECE &apos;27
              </p>
              <p className="font-mono text-[11px] text-black/55">
                SPNREC Araria · CGPA 7.18
              </p>
            </div>
          </div>

          {/* Concise summary snapshot */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-[15px] text-black/80 leading-relaxed">
              Full-stack web developer working with React, FastAPI, Node.js, and MongoDB. Delivered two live client projects (Campus Bites &amp; Sagar CSC), built RepoScope for the micro1 Hackathon, and contributes to open source (GSSoC &apos;26, WoCS &apos;26).
            </p>
            <p className="font-mono text-[11px] text-black/50">
              Bihar, India · +91 9263137206 · krashtrabhushan@gmail.com
            </p>
          </div>

          {/* Actions: View Full PDF & Direct Download */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="w-full px-6 py-3.5 rounded-full bg-black text-white font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-black/80 transition-colors flex items-center justify-center gap-2 border-none cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </button>

            <a
              href={RESUME_PDF_URL}
              download="Rashtra_Bhushan_Kumar_Resume.pdf"
              className="w-full px-6 py-3.5 rounded-full border border-black text-black font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Screen Monochrome PDF Resume Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Resume viewer"
          >
            <div
              className="absolute inset-0"
              onClick={() => setViewerOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="relative z-10 w-full max-w-5xl h-[92svh] bg-white text-black rounded-[16px] overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Viewer Top Bar */}
              <div className="px-5 sm:px-7 py-4 border-b border-black/10 flex items-center justify-between gap-4 shrink-0 bg-white">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-black shrink-0" />
                  <span className="font-display font-bold text-sm sm:text-base truncate">
                    Rashtra_Bhushan_Kumar_Resume.pdf
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <a
                    href={RESUME_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-black/20 font-mono text-[10px] uppercase tracking-[0.12em] text-black hover:bg-black hover:text-white transition-colors"
                  >
                    <span>Open Tab</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={RESUME_PDF_URL}
                    download="Rashtra_Bhushan_Kumar_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black text-white font-mono text-[10px] uppercase tracking-[0.12em] hover:bg-black/80 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center bg-white text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Embedded Real PDF Viewer */}
              <div className="flex-1 bg-[#F4F4F1] overflow-hidden">
                <iframe
                  src={`${RESUME_PDF_URL}#view=FitH`}
                  title="Rashtra Bhushan Kumar Resume"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
