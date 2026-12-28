import { useState, useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX - 4}px`
        dotRef.current.style.top = `${e.clientY - 4}px`
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${e.clientX - 20}px`
        ringRef.current.style.top = `${e.clientY - 20}px`
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, .magnetic-btn, .tilt-card')) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, .magnetic-btn, .tilt-card')) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-charcoal rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{ transition: 'transform 0.1s ease' }}
      />
      <div
        ref={ringRef}
        className={`fixed w-10 h-10 border rounded-full pointer-events-none z-[9999] transition-all duration-300 ${
          isHovering
            ? 'w-[60px] h-[60px] border-charcoal/60'
            : 'border-charcoal/30'
        }`}
      />
    </>
  )
}