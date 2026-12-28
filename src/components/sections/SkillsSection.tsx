import { motion } from 'framer-motion'
import { skillCategories, stackProficiency } from '@/data/portfolio'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#000000] text-[#FFFFFF] px-6 sm:px-10 lg:px-12 py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Giant #AFAFAF display title matching fineacts.co Band 5 (Partners) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-extrabold text-[clamp(4rem,13vw,11rem)] leading-[0.82] tracking-[-0.04em] text-[#AFAFAF]"
          >
            Stack
          </motion.h2>
          <p className="font-display text-lg sm:text-2xl text-white/50 max-w-sm sm:text-right">
            Good products take the right tools.
          </p>
        </div>

        {/* FineActs vertical divider columns (scaleY 0 → 1 from bottom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {skillCategories.map((cat, idx) => (
            <div key={cat.title} className="relative py-8 sm:py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              {idx > 0 && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                  style={{ transformOrigin: 'bottom' }}
                  className="hidden lg:block absolute left-0 top-0 bottom-0 w-[1px] bg-[#AFAFAF]/40"
                />
              )}
              <div className="lg:hidden border-t border-[#AFAFAF]/25 pt-6 -mt-6 mb-4 first:hidden" />

              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AFAFAF] block mb-4">
                0{idx + 1} / {cat.title}
              </span>
              <ul className="space-y-2.5">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-display text-lg sm:text-xl font-medium text-white/85 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Clean Proficiency Readout Row */}
        <div className="mt-20 pt-10 border-t border-[#AFAFAF]/30 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {stackProficiency.map((tool, idx) => (
            <div key={tool.name} className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-lg font-semibold text-white">
                  {tool.name}
                </span>
                <span className="font-mono text-xs text-[#AFAFAF] tabular-nums">
                  {tool.level}%
                </span>
              </div>
              <div className="w-full h-[2px] bg-white/15 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: tool.level / 100 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: idx * 0.05, ease: [0.19, 1, 0.22, 1] }}
                  className="h-full bg-white origin-left"
                />
              </div>
              <p className="text-xs text-[#AFAFAF]/80 leading-relaxed">{tool.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
