import type { ReactNode } from 'react'

interface OrbitElementProps {
  children: ReactNode
  radius?: number
  speed?: number
  delay?: number
}

export function OrbitElement({ children, radius = 100, speed = 20, delay = 0 }: OrbitElementProps) {
  return (
    <div
      className="absolute"
      style={{
        animation: `orbit ${speed}s linear infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <div
        style={{
          animation: `counter-orbit ${speed}s linear infinite`,
          animationDelay: `${delay}s`,
        }}
      >
        <div style={{ transform: `translateX(${radius}px)` }}>{children}</div>
      </div>
    </div>
  )
}