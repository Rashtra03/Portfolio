import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Copy } from 'lucide-react'

const EMAIL = 'krashtrabhushan@gmail.com'

export function ContactSection() {
  const [visitorEmail, setVisitorEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!visitorEmail.trim()) return
    const subject = encodeURIComponent('Hello Rashtra — Project / Opportunity')
    const body = encodeURIComponent(`Hi Rashtra,\n\nI'd love to connect.\n\nReach me at: ${visitorEmail}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
    window.setTimeout(() => setSent(false), 3000)
    setVisitorEmail('')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full min-h-[76svh] bg-[#000000] text-[#FFFFFF] px-6 sm:px-10 lg:px-12 py-24 sm:py-32 flex flex-col justify-between overflow-hidden"
    >
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between gap-16">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.03em] text-white max-w-3xl"
          >
            Cold emails suck.
            <br />
            Good work doesn&apos;t.
            <br />
            Say hello.
          </motion.h2>

          {/* Subtle monochrome stamp seal */}
          <motion.div
            initial={{ rotate: 4, scale: 0.9, opacity: 0 }}
            whileInView={{ rotate: 11, scale: 1, opacity: 1 }}
            whileHover={{ rotate: -6, scale: 1.06 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            aria-hidden="true"
            className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 select-none"
          >
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <path
                d="M60 4 L71 17 L88 12 L91 29 L108 32 L103 49 L116 60 L103 71 L108 88 L91 91 L88 108 L71 103 L60 116 L49 103 L32 108 L29 91 L12 88 L17 71 L4 60 L17 49 L12 32 L29 29 L32 12 L49 17 Z"
                fill="#FFFFFF"
              />
              <circle cx="44" cy="52" r="5" fill="#000000" />
              <circle cx="76" cy="52" r="5" fill="#000000" />
              <path
                d="M40 68 Q60 88 80 68"
                fill="none"
                stroke="#000000"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Full-width bottom-ruled email input whose Send button reveals once typed */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="relative flex items-center border-b border-white/40 focus-within:border-white transition-colors pb-3">
            <label htmlFor="visitor-email" className="sr-only">
              Your email
            </label>
            <input
              id="visitor-email"
              type="email"
              required
              value={visitorEmail}
              onChange={(e) => setVisitorEmail(e.target.value)}
              placeholder="Your email"
              className="w-full bg-transparent text-2xl sm:text-4xl lg:text-5xl font-display font-medium text-white placeholder:text-white/35 focus:outline-none pr-32"
            />
            <button
              type="submit"
              className={`absolute right-0 inline-flex items-center gap-2 font-display font-bold text-lg sm:text-2xl text-white bg-transparent border-none cursor-pointer transition-all duration-300 ${
                visitorEmail.trim().length > 0
                  ? 'opacity-100 visible translate-x-0'
                  : 'opacity-0 invisible translate-x-3'
              }`}
            >
              <span>Send</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
            <div className="flex items-center gap-5 flex-wrap">
              <a href={`mailto:${EMAIL}`} className="fa-link text-white font-semibold lowercase tracking-normal font-inter text-sm">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 bg-transparent border-none cursor-pointer p-0 text-white/85 font-mono text-[11px] uppercase tracking-[0.12em] hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <span>{sent ? 'Opening your mail app…' : 'Open for roles & collaborations'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
