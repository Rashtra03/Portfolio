import { useRef } from 'react'
import { FallingWordmark } from '@/components/ui/FallingWordmark'

const primaryLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

const secondaryLinks = [
  { label: 'Portfolio', href: 'https://rashtrab.vercel.app', external: true },
  { label: 'GitHub', href: 'https://github.com/Rashtra03', external: true },
  { label: 'GSSoC 2026', href: 'https://gssoc.girlscript.tech/', external: true },
  { label: 'Email', href: 'mailto:krashtrabhushan@gmail.com', external: false },
  { label: 'Back to top', href: '#top', external: false },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const shelfRef = useRef<HTMLDivElement>(null)

  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    /* EXACT fineacts.co footer: #FFFFFF canvas, giant RASHTRA letters that fall under gravity & kick/spin when cursor sweeps through them, lower-left slot-hover link columns, bold bottom-left uppercase manifesto */
    <footer
      ref={footerRef}
      className="relative w-full min-h-[92svh] bg-[#FFFFFF] text-[#000000] overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-12 pb-10 sm:pb-14"
    >
      {/* Interactive Gravity-Physics Giant Wordmark */}
      <FallingWordmark
        text="RASHTRA"
        containerRef={footerRef}
        shelfRef={shelfRef}
      />

      {/* Lower-Left Navigation & Social Columns (exact slot-machine roll hover effect) */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto mt-auto pt-28 sm:pt-36 space-y-16 sm:space-y-24">
        <div ref={shelfRef} className="inline-flex flex-row gap-14 sm:gap-20 lg:gap-24">
          <ul className="space-y-2 sm:space-y-2.5 text-lg sm:text-xl lg:text-2xl font-display font-normal text-black">
            {primaryLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-text={link.label}
                  onClick={(e) => handleInternalClick(e, link.href)}
                  className="slot-link text-black"
                >
                  <span className="slot-link-inner">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul className="space-y-2 sm:space-y-2.5 text-lg sm:text-xl lg:text-2xl font-display font-normal text-black">
            {secondaryLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-text={link.label}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={
                    !link.external && link.href.startsWith('#')
                      ? (e) => handleInternalClick(e, link.href)
                      : undefined
                  }
                  className="slot-link text-black"
                >
                  <span className="slot-link-inner">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom-left bold uppercase manifesto line (exact fineacts.co closer) */}
        <p className="font-display font-black uppercase text-base sm:text-xl lg:text-2xl tracking-[-0.02em] text-black">
          UNTIL EVERYTHING IS BUILT, I SHIP.
        </p>
      </div>
    </footer>
  )
}
