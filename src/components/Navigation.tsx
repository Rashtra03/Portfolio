import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [visible, setVisible] = useState(false)
  const [hiddenOnDown, setHiddenOnDown] = useState(false)
  const [overDarkStage, setOverDarkStage] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      const pastHero = y > window.innerHeight * 0.72
      setVisible(pastHero)

      // Slide-up auto-hide on downward scroll, reveal on upward scroll (fineacts.co behavior)
      if (pastHero) {
        if (y > lastScrollY.current + 12) {
          setHiddenOnDown(true)
        } else if (y < lastScrollY.current - 6) {
          setHiddenOnDown(false)
        }
      } else {
        setHiddenOnDown(false)
      }
      lastScrollY.current = y

      const projectsEl = document.getElementById('projects')
      if (projectsEl) {
        const rect = projectsEl.getBoundingClientRect()
        setOverDarkStage(rect.top <= 56 && rect.bottom >= 56)
      } else {
        setOverDarkStage(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    if (href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            initial={{ y: -64 }}
            animate={{ y: hiddenOnDown && !mobileOpen ? -64 : 0 }}
            exit={{ y: -64 }}
            transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed top-0 left-0 right-0 z-40 h-[56px] px-6 sm:px-10 flex items-center transition-colors duration-300 ${
              overDarkStage
                ? 'bg-[#000000]/90 backdrop-blur-md text-white border-b border-white/10'
                : 'bg-[#FFFFFF]/95 backdrop-blur-md text-black border-b border-black/10'
            }`}
          >
            <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleNavClick('#hero')}
                className="font-display font-bold text-lg sm:text-xl uppercase tracking-[-0.03em] bg-transparent border-none cursor-pointer p-0 text-current"
              >
                RASHTRA<span className="text-[10px] align-top ml-0.5 font-sans">®</span>
              </button>

              {/* Desktop links matching fineacts.co right-aligned uppercase row */}
              <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="fa-link font-mono text-[11px] font-semibold uppercase tracking-[0.12em] bg-transparent border-none cursor-pointer p-0 text-current"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              {/* Mobile trigger */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="md:hidden font-mono text-[11px] font-semibold uppercase tracking-[0.14em] bg-transparent border-none cursor-pointer p-0 text-current"
              >
                MENU
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Crisp Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#000000] text-white flex flex-col justify-between px-6 py-8 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xl uppercase tracking-[-0.03em] text-white">
                RASHTRA®
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center bg-transparent text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="text-left font-display text-4xl font-bold uppercase tracking-[-0.03em] bg-transparent border-none cursor-pointer p-0 text-white hover:text-white/60 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
              UNTIL EVERYTHING IS BUILT, I SHIP.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
