import { marqueeSkills } from '@/data/portfolio'

export function MarqueeSection() {
  const track = [...marqueeSkills, ...marqueeSkills]

  return (
    <section
      aria-label="Core technologies"
      className="py-6 sm:py-7 overflow-hidden bg-[#000000] text-white pause-on-hover"
    >
      <div className="flex w-max animate-marquee" style={{ animationDuration: '28s' }}>
        {track.map((skill, i) => (
          <div key={`${skill}-${i}`} className="flex items-center shrink-0">
            <span className="mx-6 sm:mx-8 text-xl sm:text-3xl font-display font-semibold uppercase tracking-[-0.02em] text-white/35 hover:text-white transition-colors duration-300 whitespace-nowrap select-none">
              {skill}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  )
}
