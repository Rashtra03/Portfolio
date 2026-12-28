import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-white mix-blend-difference z-[80] origin-left pointer-events-none"
      style={{ scaleX }}
    />
  )
}
