import { useEffect, useRef, useState } from 'react'

interface LetterBody {
  char: string
  el: HTMLSpanElement | null
  x: number
  y: number
  vx: number
  vy: number
  angle: number
  omega: number
  w: number
  h: number
  radius: number
}

interface FallingWordmarkProps {
  text: string
  containerRef: React.RefObject<HTMLElement>
  shelfRef: React.RefObject<HTMLDivElement>
}

export function FallingWordmark({ text, containerRef, shelfRef }: FallingWordmarkProps) {
  const wordRef = useRef<HTMLDivElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [falling, setFalling] = useState(false)
  const startedRef = useRef(false)
  const bodiesRef = useRef<LetterBody[]>([])
  const pointerRef = useRef({ x: -9999, y: -9999, prevX: -9999, prevY: -9999, active: false })
  const rafRef = useRef<number | null>(null)

  const letters = text.split('')

  const startPhysics = () => {
    const container = containerRef.current
    const wordEl = wordRef.current
    if (!container || !wordEl || startedRef.current) return

    const containerRect = container.getBoundingClientRect()
    const centerX = containerRect.width * 0.5

    // Measure exact rendered screen coordinates BEFORE switching to absolute positioning
    const measured: LetterBody[] = []
    letterRefs.current.forEach((el, idx) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left - containerRect.left + r.width * 0.5
      const cy = r.top - containerRect.top + r.height * 0.5
      const radius = Math.min(r.width, r.height) * 0.44
      measured.push({
        char: letters[idx],
        el,
        x: cx,
        y: cy,
        // Gentle, graceful initial release (slow float, subtle tilt — exact fineacts.co pace)
        vx: (centerX - cx) * 0.003 + (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.35,
        angle: 0,
        omega: (Math.random() - 0.5) * 0.016,
        w: r.width,
        h: r.height,
        radius,
      })
    })

    if (measured.length === 0) return

    startedRef.current = true
    bodiesRef.current = measured
    setFalling(true)
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !startedRef.current) {
        startPhysics()
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (!startedRef.current) {
        startPhysics()
      }
      if (!pointerRef.current.active) {
        pointerRef.current.prevX = x
        pointerRef.current.prevY = y
        pointerRef.current.active = true
      }
      pointerRef.current.x = x
      pointerRef.current.y = y
    }

    const handlePointerLeave = () => {
      pointerRef.current.active = false
      pointerRef.current.x = -9999
      pointerRef.current.y = -9999
      pointerRef.current.prevX = -9999
      pointerRef.current.prevY = -9999
    }

    container.addEventListener('pointerenter', handleEnter)
    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('pointerleave', handlePointerLeave)

    // Touch fallback: trigger calmly after entering viewport
    let touchTimer: number | null = null
    const canHover = window.matchMedia('(hover: hover)').matches
    const observer = new IntersectionObserver(
      (entries) => {
        if (!canHover && entries[0]?.isIntersecting && !startedRef.current) {
          touchTimer = window.setTimeout(() => startPhysics(), 1000)
        }
      },
      { threshold: 0.55 },
    )
    observer.observe(container)

    return () => {
      container.removeEventListener('pointerenter', handleEnter)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      observer.disconnect()
      if (touchTimer !== null) window.clearTimeout(touchTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef])

  useEffect(() => {
    if (!falling) return
    const container = containerRef.current
    if (!container) return

    let lastTime = performance.now()
    // Carefully tuned calm, weighted physics matching fineacts.co's graceful fall & slow rotation
    const gravity = 0.22
    const restitution = 0.42
    const linearDamping = 0.99
    const angularDamping = 0.935
    const maxSpeed = 8.5
    const maxOmega = 0.048
    const pushRadius = 38

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.6667, 1.4)
      lastTime = now

      const bodies = bodiesRef.current
      const cRect = container.getBoundingClientRect()
      const W = cRect.width
      const H = cRect.height

      const isDesktop = W >= 800
      let shelfRight = 0
      let shelfTop = H
      if (isDesktop && shelfRef.current) {
        const sRect = shelfRef.current.getBoundingClientRect()
        shelfRight = Math.min(W * 0.44, sRect.right - cRect.left + 24)
        shelfTop = Math.max(220, sRect.top - cRect.top - 12)
      }

      // 1. Gentle cursor kick impulse (clamped so sweeping never flings or hyper-spins letters)
      const ptr = pointerRef.current
      if (ptr.active) {
        const mvx = Math.max(-24, Math.min(24, ptr.x - ptr.prevX))
        const mvy = Math.max(-24, Math.min(24, ptr.y - ptr.prevY))
        const mSpeed = Math.hypot(mvx, mvy)

        if (mSpeed > 0.6) {
          const segLenSq = mvx * mvx + mvy * mvy
          for (const b of bodies) {
            const t =
              segLenSq > 0
                ? Math.max(0, Math.min(1, ((b.x - ptr.prevX) * mvx + (b.y - ptr.prevY) * mvy) / segLenSq))
                : 0
            const cx = ptr.prevX + t * mvx
            const cy = ptr.prevY + t * mvy
            const dist = Math.hypot(b.x - cx, b.y - cy)
            const hitDist = b.radius + pushRadius

            if (dist < hitDist) {
              const strength = 1 - dist / hitDist
              b.vx += mvx * 0.16 * strength
              b.vy += mvy * 0.16 * strength - 0.35 * strength
              const cross = (cx - b.x) * mvy - (cy - b.y) * mvx
              b.omega += cross * 0.00009 * strength
            }
          }
        }
        ptr.prevX = ptr.x
        ptr.prevY = ptr.y
      }

      // 2. Integrate velocity, gravity & strict angular clamp
      for (const b of bodies) {
        b.vy += gravity * dt
        b.vx *= Math.pow(linearDamping, dt)
        b.vy *= Math.pow(linearDamping, dt)
        b.omega *= Math.pow(angularDamping, dt)

        const speed = Math.hypot(b.vx, b.vy)
        if (speed > maxSpeed) {
          const s = maxSpeed / speed
          b.vx *= s
          b.vy *= s
        }
        if (b.omega > maxOmega) b.omega = maxOmega
        if (b.omega < -maxOmega) b.omega = -maxOmega

        b.x += b.vx * dt
        b.y += b.vy * dt
        b.angle += b.omega * dt
      }

      // 3. Soft letter-to-letter collision solver (minimal spin transfer)
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i]
            const b = bodies[j]
            const dx = b.x - a.x
            const dy = b.y - a.y
            const dist = Math.hypot(dx, dy)
            const minDist = a.radius + b.radius

            if (dist > 0.0001 && dist < minDist) {
              const nx = dx / dist
              const ny = dy / dist
              const overlap = (minDist - dist) * 0.5
              a.x -= nx * overlap
              a.y -= ny * overlap
              b.x += nx * overlap
              b.y += ny * overlap

              const rvx = b.vx - a.vx
              const rvy = b.vy - a.vy
              const relNormal = rvx * nx + rvy * ny
              if (relNormal < 0) {
                const impulse = -(1 + restitution) * relNormal * 0.5
                a.vx -= impulse * nx
                a.vy -= impulse * ny
                b.vx += impulse * nx
                b.vy += impulse * ny

                // Whisper-gentle tangential roll
                const tangent = -rvx * ny + rvy * nx
                a.omega -= tangent * 0.00035
                b.omega += tangent * 0.00035
              }
            }
          }
        }
      }

      // 4. Walls & L-shaped floor shelf with calm settle damping
      for (const b of bodies) {
        const r = b.radius
        if (b.x - r < 0) {
          b.x = r
          b.vx = Math.abs(b.vx) * restitution
          b.omega += b.vy * 0.0005
        } else if (b.x + r > W) {
          b.x = W - r
          b.vx = -Math.abs(b.vx) * restitution
          b.omega -= b.vy * 0.0005
        }

        if (b.y - r < -24) {
          b.y = r - 24
          b.vy = Math.abs(b.vy) * restitution
        }

        if (isDesktop && b.x < shelfRight) {
          if (b.y + r > shelfTop) {
            b.y = shelfTop - r
            b.vy = -Math.abs(b.vy) * restitution
            if (Math.abs(b.vy) < 0.45) b.vy = 0
            b.vx *= 0.88
            b.omega *= 0.8
          }
        } else if (isDesktop && b.y + r > shelfTop + 12 && b.x - r < shelfRight) {
          b.x = shelfRight + r
          b.vx = Math.abs(b.vx) * restitution
        }

        if (b.y + r > H - 6) {
          b.y = H - 6 - r
          b.vy = -Math.abs(b.vy) * restitution
          if (Math.abs(b.vy) < 0.45) b.vy = 0
          b.vx *= 0.88
          b.omega *= 0.8
        }

        if (b.el) {
          b.el.style.position = 'absolute'
          b.el.style.left = '0px'
          b.el.style.top = '0px'
          b.el.style.transformOrigin = 'center center'
          b.el.style.transform = `translate3d(${b.x - b.w * 0.5}px, ${b.y - b.h * 0.5}px, 0) rotate(${b.angle}rad)`
        }
      }

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [falling, containerRef, shelfRef])

  return (
    <div
      ref={wordRef}
      aria-label={text}
      className={
        falling
          ? 'pointer-events-none absolute inset-0 z-20 overflow-visible select-none'
          : 'w-full pt-4 sm:pt-6 select-none cursor-default'
      }
    >
      <div
        className={`font-display font-extrabold uppercase text-black text-[clamp(3.25rem,17.2vw,16.5rem)] leading-[0.84] tracking-[-0.04em] whitespace-nowrap ${
          falling ? 'relative w-full h-full' : 'text-left'
        }`}
      >
        {letters.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el
            }}
            className="inline-block will-change-transform"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  )
}
