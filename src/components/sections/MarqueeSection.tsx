import { marqueeSkills } from '@/data/portfolio'

export function MarqueeSection() {
  const allSkills = [...marqueeSkills, ...marqueeSkills, ...marqueeSkills, ...marqueeSkills]

  return (
    <section className="py-12 overflow-hidden border-y border-charcoal/5 bg-warm-white">
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: '30s' }}
      >
        {allSkills.map((skill, i) => (
          <span
            key={i}
            className="mx-8 text-4xl sm:text-6xl font-grotesk font-bold text-charcoal/10 whitespace-nowrap select-none"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}