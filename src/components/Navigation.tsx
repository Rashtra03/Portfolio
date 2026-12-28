import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navItems } from '@/data/portfolio'
import { MagneticButton } from '@/components/ui/MagneticButton'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 150)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.nav
          className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-12 py-4 bg-off-white/90 backdrop-blur-xl border-b border-charcoal/5 shadow-sm transition-all duration-500"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <motion.a
              href="#"
              className="font-grotesk text-xl font-bold text-charcoal tracking-tight"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              RASHTRA<span className="text-muted-gray">.</span>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="text-xs xl:text-sm font-medium text-muted-gray hover:text-charcoal transition-colors relative group bg-transparent border-none cursor-pointer"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-charcoal transition-all duration-300 group-hover:w-full" />
                </motion.button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <MagneticButton className="px-6 py-2.5 bg-charcoal text-off-white rounded-full text-xs xl:text-sm font-medium hover:bg-deep-charcoal transition-colors">
                <a href="mailto:krashtrabhushan@gmail.com">Let&apos;s Talk</a>
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                className="flex flex-col gap-1.5 p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                <motion.span
                  className="w-6 h-0.5 bg-charcoal block"
                  animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                />
                <motion.span
                  className="w-6 h-0.5 bg-charcoal block"
                  animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                />
                <motion.span
                  className="w-6 h-0.5 bg-charcoal block"
                  animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            className="lg:hidden overflow-hidden"
            initial={false}
            animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-6 pb-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left text-base font-medium text-charcoal bg-transparent border-none cursor-pointer py-1"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="mailto:krashtrabhushan@gmail.com"
                className="inline-block px-6 py-3 bg-charcoal text-off-white rounded-full text-sm font-medium text-center mt-2"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}