import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { Project } from '@/types'

/* ------------------------------------------------------------------ */
/*  Shaders                                                            */
/* ------------------------------------------------------------------ */

const gridVertexShader = `
  uniform float uTime;
  uniform vec2 uMouseWorld;
  uniform float uMouseEnergy;
  uniform float uVelocity;
  varying vec2 vWorldPos;
  varying float vRipple;

  void main() {
    vec3 pos = position;
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);

    // Subtle floor wave reacting to cursor proximity & scroll momentum
    float dist = length(worldPos.xz - uMouseWorld);
    float cursorWave = exp(-dist * dist * 0.085) * sin(dist * 2.2 - uTime * 5.0) * 0.24 * uMouseEnergy;
    float ambientWave = sin(worldPos.x * 0.24 + uTime * 0.55) * cos(worldPos.z * 0.26 + uTime * 0.42) * 0.035;
    float speedRipple = sin(worldPos.x * 0.62 - uTime * 2.0) * min(abs(uVelocity) * 0.022, 0.14);

    pos.z += cursorWave + ambientWave + speedRipple;
    vWorldPos = worldPos.xz;
    vRipple = abs(cursorWave);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const gridFragmentShader = `
  uniform float uScrollX;
  uniform vec2 uMouseWorld;
  uniform float uMouseEnergy;
  varying vec2 vWorldPos;
  varying float vRipple;

  void main() {
    vec2 gridUv = vec2(vWorldPos.x + uScrollX, vWorldPos.y) * 0.68;
    vec2 cell = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), 0.0001);
    float line = 1.0 - min(min(cell.x, cell.y), 1.0);

    // Smooth radial fade into pure #000000 background matching jesperlandberg.com
    float distOrigin = length(vec2(vWorldPos.x * 0.52, (vWorldPos.y + 1.2) * 0.85));
    float horizonFade = 1.0 - smoothstep(2.4, 12.5, distOrigin);
    float backFade = smoothstep(-15.0, -1.2, vWorldPos.y);

    // Brighten lines softly beneath the cursor wave
    float cursorGlow = exp(-pow(length(vWorldPos - uMouseWorld), 2.0) * 0.095) * uMouseEnergy;
    float alpha = line * horizonFade * backFade * (0.24 + cursorGlow * 0.36 + vRipple * 0.55);

    vec3 color = mix(vec3(0.58), vec3(1.0), clamp(cursorGlow + vRipple * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(color, alpha);
  }
`

const cardVertexShader = `
  #define MAX_TRAIL 8

  uniform float uTime;
  uniform float uVelocity;
  uniform float uHover;
  uniform vec3 uTrail[MAX_TRAIL]; // xy = world xy, z = energy
  uniform vec2 uCursorDir;

  varying vec2 vUv;
  varying float vWaveCrest;
  varying float vRippleEnergy;

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 worldBase = modelMatrix * vec4(pos, 1.0);
    float wx = worldBase.x;

    // 1. Continuous 3D horizontal sinusoidal ribbon curve across ALL cards (Jesper Landberg silhouette)
    float ribbonZ = sin(wx * 0.48 + uTime * 0.44) * 0.52
                  + cos(wx * 0.25 - uTime * 0.28) * 0.16;
    float ribbonY = sin(wx * 0.38 + uTime * 0.36) * 0.11;

    // 2. Scroll/drag velocity silk whip bend
    float bend = sin(uv.x * 3.14159265) * clamp(uVelocity * 0.048, -0.68, 0.68);
    float skewZ = (uv.x - 0.5) * clamp(uVelocity * 0.03, -0.4, 0.4);

    // 3. Localized cursor-reactive liquid wave ripple (smooth organic glass displacement)
    float totalDisp = 0.0;
    float totalEnergy = 0.0;
    vec2 pushXY = vec2(0.0);

    for (int i = 0; i < MAX_TRAIL; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.002) {
        vec2 delta = worldBase.xy - pt.xy;
        float d = length(delta);
        float falloff = exp(-d * d * 0.92);
        float ripple = sin(d * 5.6 - uTime * 7.8 + float(i) * 0.65);
        float disp = (0.42 * falloff + 0.24 * falloff * ripple) * pt.z;
        totalDisp += disp;
        totalEnergy += falloff * pt.z;
        if (d > 0.0001) {
          pushXY += normalize(delta) * falloff * pt.z * 0.10;
        }
      }
    }

    // Subtle elevation on hover
    float hoverLift = uHover * 0.1;

    pos.x += pushXY.x + uCursorDir.x * totalEnergy * 0.075;
    pos.y += ribbonY + pushXY.y + uCursorDir.y * totalEnergy * 0.075;
    pos.z += ribbonZ + bend + skewZ + totalDisp + hoverLift;

    vWaveCrest = (ribbonZ * 0.34) + totalDisp * 1.45;
    vRippleEnergy = clamp(totalEnergy, 0.0, 1.6);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const cardFragmentShader = `
  #define MAX_TRAIL 8

  uniform sampler2D uTexture;
  uniform vec2 uCardSize;
  uniform float uTime;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uVelocity;
  uniform vec3 uTrail[MAX_TRAIL];
  uniform vec2 uCardCenter;

  varying vec2 vUv;
  varying float vWaveCrest;
  varying float vRippleEnergy;

  float roundedRectSDF(vec2 p, vec2 halfSize, float radius) {
    vec2 q = abs(p) - halfSize + radius;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
  }

  void main() {
    vec2 localPos = (vUv - 0.5) * uCardSize;
    vec2 worldApprox = uCardCenter + localPos;

    // Liquid UV displacement synced seamlessly with vertex ripple trail
    vec2 uvOffset = vec2(0.0);
    for (int i = 0; i < MAX_TRAIL; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.002) {
        vec2 delta = worldApprox - pt.xy;
        float d = length(delta);
        float falloff = exp(-d * d * 0.85);
        float wave = sin(d * 6.8 - uTime * 8.4 + float(i) * 0.72);
        vec2 dir = d > 0.0001 ? normalize(delta) : vec2(0.0);
        uvOffset += dir * falloff * wave * 0.028 * pt.z;
      }
    }

    // Subtle velocity parallax inside frame
    uvOffset.x -= clamp(uVelocity * 0.0024, -0.024, 0.024);

    vec2 sampleUv = clamp(vUv + uvOffset, 0.002, 0.998);
    vec4 tex = texture2D(uTexture, sampleUv);

    // Whisper-subtle specular sheen on wave crest & ripple
    vec3 color = tex.rgb;
    float sheen = clamp(vWaveCrest * 0.08 + vRippleEnergy * 0.08, -0.04, 0.14);
    color += vec3(sheen);
    color = mix(color, color * 1.045, uHover);

    // Crisp anti-aliased rounded corners (matches rounded-20 cards on jesperlandberg.com)
    float radius = 0.22;
    float dist = roundedRectSDF(localPos, uCardSize * 0.5, radius);
    float edgeWidth = max(fwidth(dist), 0.004);
    float mask = 1.0 - smoothstep(-edgeWidth, edgeWidth, dist);

    if (mask < 0.01) discard;

    gl_FragColor = vec4(color, mask * uOpacity);
  }
`

/* ------------------------------------------------------------------ */
/*  Composite Card Texture Builder (artwork + warped title + → badge)  */
/* ------------------------------------------------------------------ */

function drawEditorialFallback(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: Project,
) {
  const accent = project.accentHex || '#888888'
  const bg = ctx.createLinearGradient(0, 0, w, h)
  if (project.id % 2 === 0) {
    bg.addColorStop(0, '#18181b')
    bg.addColorStop(0.55, '#27272a')
    bg.addColorStop(1, '#09090b')
  } else {
    bg.addColorStop(0, '#e7e2da')
    bg.addColorStop(0.6, '#d4cdc2')
    bg.addColorStop(1, '#a99e90')
  }
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const orb = ctx.createRadialGradient(w * 0.52, h * 0.52, w * 0.04, w * 0.52, h * 0.52, w * 0.36)
  orb.addColorStop(0, accent)
  orb.addColorStop(0.55, `${accent}44`)
  orb.addColorStop(1, 'transparent')
  ctx.fillStyle = orb
  ctx.fillRect(0, 0, w, h)

  ctx.save()
  ctx.strokeStyle = project.id % 2 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(26,26,26,0.16)'
  ctx.lineWidth = Math.max(2, w * 0.004)
  ctx.beginPath()
  ctx.ellipse(w * 0.5, h * 0.62, w * 0.28, h * 0.14, 0, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = project.id % 2 === 0 ? 'rgba(255,255,255,0.92)' : 'rgba(20,20,20,0.9)'
  ctx.font = `700 ${Math.round(h * 0.16)}px "Space Grotesk", "Inter", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(project.title.split(' ')[0].toUpperCase(), w * 0.5, h * 0.45)
  ctx.restore()
}

function drawCardOverlayChrome(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: Project,
) {
  // Subtle bottom gradient scrim so white title reads cleanly on light & dark covers
  const scrim = ctx.createLinearGradient(0, h * 0.64, 0, h)
  scrim.addColorStop(0, 'rgba(0,0,0,0)')
  scrim.addColorStop(1, 'rgba(0,0,0,0.52)')
  ctx.fillStyle = scrim
  ctx.fillRect(0, h * 0.64, w, h * 0.36)

  // Bottom-left crisp project title (warps in 3D right with the card!)
  const padX = Math.round(w * 0.038)
  const padY = Math.round(h * 0.062)
  ctx.save()
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(0,0,0,0.34)'
  ctx.shadowBlur = 10
  ctx.font = `500 ${Math.round(h * 0.048)}px "Space Grotesk", "Inter", sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(project.title, padX, h - padY)
  ctx.restore()

  // Bottom-right tiny circular black arrow badge (exact match to jesperlandberg.com cards)
  const badgeR = Math.round(h * 0.03)
  const cx = w - padX - badgeR
  const cy = h - padY - badgeR * 0.32
  ctx.save()
  ctx.fillStyle = '#0a0a0a'
  ctx.beginPath()
  ctx.arc(cx, cy, badgeR, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = Math.max(2, badgeR * 0.14)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const arrowHalf = badgeR * 0.34
  ctx.beginPath()
  ctx.moveTo(cx - arrowHalf, cy)
  ctx.lineTo(cx + arrowHalf, cy)
  ctx.moveTo(cx + arrowHalf * 0.2, cy - arrowHalf * 0.65)
  ctx.lineTo(cx + arrowHalf, cy)
  ctx.lineTo(cx + arrowHalf * 0.2, cy + arrowHalf * 0.65)
  ctx.stroke()
  ctx.restore()
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
) {
  const imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1)
  const dstAspect = w / h
  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight

  if (imgAspect > dstAspect) {
    sw = sh * dstAspect
    sx = (img.naturalWidth - sw) * 0.5
  } else {
    sh = sw / dstAspect
    sy = (img.naturalHeight - sh) * 0.5
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
}

function createCardTexture(
  project: Project,
  renderer: THREE.WebGLRenderer,
): { texture: THREE.CanvasTexture; dispose: () => void } {
  const width = 1280
  const height = Math.round(width / project.aspectRatio)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  drawEditorialFallback(ctx, width, height, project)
  drawCardOverlayChrome(ctx, width, height, project)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8)
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true

  let cancelled = false
  if (project.image) {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      ctx.clearRect(0, 0, width, height)
      drawCoverImage(ctx, img, width, height)
      drawCardOverlayChrome(ctx, width, height, project)
      texture.needsUpdate = true
    }
    img.src = project.image
  }

  return {
    texture,
    dispose: () => {
      cancelled = true
      texture.dispose()
    },
  }
}

/* ------------------------------------------------------------------ */
/*  Component Props                                                    */
/* ------------------------------------------------------------------ */

interface WaveProjectsCanvasProps {
  projects: Project[]
  /** Live scroll progress ref (0 → 1) driven by the sticky outer section scroll */
  scrollProgressRef: React.MutableRefObject<number>
  onSelectProject: (project: Project) => void
  onActiveChange?: (index: number) => void
}

interface CardInstance {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  project: Project
  projectIndex: number
  baseOffset: number
  width: number
  height: number
  hover: number
}

const MAX_TRAIL = 8

export function WaveProjectsCanvas({
  projects,
  scrollProgressRef,
  onSelectProject,
  onActiveChange,
}: WaveProjectsCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const onSelectRef = useRef(onSelectProject)
  const onActiveRef = useRef(onActiveChange)
  onSelectRef.current = onSelectProject
  onActiveRef.current = onActiveChange

  useEffect(() => {
    const container = containerRef.current
    if (!container || projects.length === 0) return

    // Setup WebGL renderer
    const width = Math.max(container.clientWidth, 1)
    const height = Math.max(container.clientHeight, 1)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    renderer.setClearColor(0x000000, 1)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    // Scene & Camera (generous black cinema margins above & below cards, matching jesperlandberg.com)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 0.08, width < 640 ? 11.4 : 8.9)
    camera.lookAt(0, -0.06, 0)

    // Perspective wireframe grid floor
    const gridGeo = new THREE.PlaneGeometry(58, 36, 72, 48)
    const gridMat = new THREE.ShaderMaterial({
      vertexShader: gridVertexShader,
      fragmentShader: gridFragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uScrollX: { value: 0 },
        uMouseWorld: { value: new THREE.Vector2(0, 0) },
        uMouseEnergy: { value: 0 },
        uVelocity: { value: 0 },
      },
    })
    const gridMesh = new THREE.Mesh(gridGeo, gridMat)
    gridMesh.rotation.x = -Math.PI / 2
    gridMesh.position.set(0, -1.78, -2.5)
    scene.add(gridMesh)

    // Exact Jesper Landberg proportion (~43.5svh) showing center + both flanking curved cards
    const baseHeight = width < 640 ? 2.2 : 2.82
    const cardGap = width < 640 ? 0.16 : 0.22
    const textureHandles = projects.map((project) => createCardTexture(project, renderer))

    // Single track positions from first card center → last card center
    const cardCenters: number[] = []
    let cursorX = 0
    const singleWidths = projects.map((p) => baseHeight * p.aspectRatio)
    singleWidths.forEach((w) => {
      cardCenters.push(cursorX + w * 0.5)
      cursorX += w + cardGap
    })
    const totalTrackWidth = cursorX

    // Repeat track so left/right flanking cards stay visible at both start and end
    const repeatCount = 3
    const cards: CardInstance[] = []
    const trailUniforms = Array.from({ length: MAX_TRAIL }, () => new THREE.Vector3(0, 0, 0))
    const cursorDirUniform = new THREE.Vector2(0, 0)

    for (let r = -1; r < repeatCount - 1; r++) {
      projects.forEach((project, idx) => {
        const cardW = singleWidths[idx]
        const cardH = baseHeight
        const geo = new THREE.PlaneGeometry(cardW, cardH, 64, 42)
        const mat = new THREE.ShaderMaterial({
          vertexShader: cardVertexShader,
          fragmentShader: cardFragmentShader,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            uTexture: { value: textureHandles[idx].texture },
            uCardSize: { value: new THREE.Vector2(cardW, cardH) },
            uTime: { value: 0 },
            uVelocity: { value: 0 },
            uHover: { value: 0 },
            uOpacity: { value: 1 },
            uTrail: { value: trailUniforms },
            uCursorDir: { value: cursorDirUniform },
            uCardCenter: { value: new THREE.Vector2(0, 0) },
          },
        })
        const mesh = new THREE.Mesh(geo, mat)
        const baseOffset = cardCenters[idx] + r * totalTrackWidth
        scene.add(mesh)

        cards.push({
          mesh,
          project,
          projectIndex: idx,
          baseOffset,
          width: cardW,
          height: cardH,
          hover: 0,
        })
      })
    }

    const startScroll = cardCenters[0] ?? 0
    const endScroll = cardCenters[cardCenters.length - 1] ?? startScroll
    let dragOffset = 0
    let currentScroll = startScroll
    let scrollVelocity = 0
    let lastActiveIndex = -1

    // Pointer, raycasting & ripple trail state
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2(10, 10)
    const carouselPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.78)
    const planeHit = new THREE.Vector3()
    const floorHit = new THREE.Vector3()
    const lastWorldPos = new THREE.Vector2(0, 0)
    let hasPointer = false
    let trailHead = 0
    let lastStampTime = 0
    let floorEnergy = 0
    let hoveredCard: CardInstance | null = null

    // Drag tracking (drag horizontally freely just like jesperlandberg.com!)
    let isDragging = false
    let dragStartX = 0
    let dragStartOffset = 0
    let dragDistance = 0

    const updatePointerNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointerNDC.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      pointerNDC.y = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1
    }

    const pushTrailPoint = (wx: number, wy: number, energy: number) => {
      trailUniforms[trailHead].set(wx, wy, Math.min(energy, 1.55))
      trailHead = (trailHead + 1) % MAX_TRAIL
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      isDragging = true
      dragStartX = e.clientX
      dragStartOffset = dragOffset
      dragDistance = 0
      renderer.domElement.style.cursor = 'grabbing'
      updatePointerNDC(e.clientX, e.clientY)
    }

    const onPointerMove = (e: PointerEvent) => {
      updatePointerNDC(e.clientX, e.clientY)
      hasPointer = true

      if (isDragging) {
        const dx = e.clientX - dragStartX
        dragDistance = Math.max(dragDistance, Math.abs(dx))
        dragOffset = dragStartOffset - dx * 0.011
      }

      raycaster.setFromCamera(pointerNDC, camera)
      if (raycaster.ray.intersectPlane(carouselPlane, planeHit)) {
        const vx = planeHit.x - lastWorldPos.x
        const vy = planeHit.y - lastWorldPos.y
        const speed = Math.hypot(vx, vy)
        lastWorldPos.set(planeHit.x, planeHit.y)

        if (speed > 0.006) {
          cursorDirUniform.lerp(new THREE.Vector2(vx, vy).clampLength(0, 1.25), 0.36)
          const now = performance.now()
          if (now - lastStampTime > 22) {
            pushTrailPoint(planeHit.x, planeHit.y, 0.58 + Math.min(speed * 2.2, 0.96))
            lastStampTime = now
          }
          floorEnergy = Math.min(1.25, floorEnergy + speed * 0.68)
        }
      }

      if (raycaster.ray.intersectPlane(floorPlane, floorHit)) {
        gridMat.uniforms.uMouseWorld.value.set(floorHit.x, floorHit.z)
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      renderer.domElement.style.cursor = hoveredCard ? 'pointer' : 'grab'

      // Click (not drag) opens the detail sheet for the hit card
      if (dragDistance < 8) {
        updatePointerNDC(e.clientX, e.clientY)
        raycaster.setFromCamera(pointerNDC, camera)
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh), false)
        if (hits.length > 0) {
          const hitMesh = hits[0].object
          const found = cards.find((c) => c.mesh === hitMesh)
          if (found) {
            onSelectRef.current(found.project)
          }
        }
      }
    }

    const onPointerLeave = () => {
      hasPointer = false
      hoveredCard = null
      isDragging = false
      renderer.domElement.style.cursor = 'grab'
    }

    // Trackpad horizontal scroll (deltaX) also glides the ribbon seamlessly
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 0.85) {
        e.preventDefault()
        dragOffset += e.deltaX * 0.0085
      }
    }

    const dom = renderer.domElement
    dom.style.cursor = 'grab'
    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointerleave', onPointerLeave)
    dom.addEventListener('wheel', onWheel, { passive: false })

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      const nextW = Math.max(container.clientWidth, 1)
      const nextH = Math.max(container.clientHeight, 1)
      camera.aspect = nextW / nextH
      camera.position.z = nextW < 640 ? 11.4 : 8.9
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(nextW, nextH, false)
    })
    resizeObserver.observe(container)

    // Visibility observer to pause WebGL loop when scrolled away
    let isVisible = true
    let rafId: number | null = null
    let lastTime = performance.now()
    let elapsedTime = 0

    const tick = () => {
      rafId = null
      if (!isVisible) return

      const now = performance.now()
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      elapsedTime += dt

      // Drive horizontal ribbon smoothly from vertical section scroll (0 → 1) + drag offset
      const progress = Math.max(0, Math.min(1, scrollProgressRef.current))
      const targetScroll = startScroll + progress * (endScroll - startScroll) + dragOffset

      const prevScroll = currentScroll
      currentScroll += (targetScroll - currentScroll) * Math.min(1, dt * 7.2)
      const instVel = (currentScroll - prevScroll) / Math.max(dt, 0.001)
      scrollVelocity += (instVel - scrollVelocity) * Math.min(1, dt * 8.2)

      // Decay cursor ripple trail smoothly
      for (let i = 0; i < MAX_TRAIL; i++) {
        trailUniforms[i].z *= Math.pow(0.075, dt)
        if (trailUniforms[i].z < 0.003) trailUniforms[i].z = 0
      }
      cursorDirUniform.multiplyScalar(Math.pow(0.11, dt))
      floorEnergy *= Math.pow(0.16, dt)

      // Update grid floor uniforms
      gridMat.uniforms.uTime.value = elapsedTime
      gridMat.uniforms.uScrollX.value = currentScroll
      gridMat.uniforms.uMouseEnergy.value = floorEnergy
      gridMat.uniforms.uVelocity.value = scrollVelocity

      // Hover raycast
      let nextHover: CardInstance | null = null
      if (hasPointer && !isDragging) {
        raycaster.setFromCamera(pointerNDC, camera)
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh), false)
        if (hits.length > 0) {
          nextHover = cards.find((c) => c.mesh === hits[0].object) || null
        }
      }
      hoveredCard = nextHover
      if (!isDragging) {
        dom.style.cursor = hoveredCard ? 'pointer' : 'grab'
      }

      // Wrap positions seamlessly around full 3-cycle width
      const fullWidth = totalTrackWidth * repeatCount
      const halfWidth = fullWidth * 0.5
      let closestDist = Infinity
      let activeIdx = 0

      for (const card of cards) {
        let x = card.baseOffset - currentScroll
        x = ((((x + halfWidth) % fullWidth) + fullWidth) % fullWidth) - halfWidth

        card.mesh.position.set(x, 0.02, 0)
        card.hover += ((hoveredCard === card ? 1 : 0) - card.hover) * Math.min(1, dt * 9.0)

        const uniforms = card.mesh.material.uniforms
        uniforms.uTime.value = elapsedTime
        uniforms.uVelocity.value = scrollVelocity
        uniforms.uHover.value = card.hover
        uniforms.uCardCenter.value.set(x, 0.02)

        if (Math.abs(x) < closestDist) {
          closestDist = Math.abs(x)
          activeIdx = card.projectIndex
        }
      }

      if (activeIdx !== lastActiveIndex) {
        lastActiveIndex = activeIdx
        onActiveRef.current?.(activeIdx)
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (rafId === null && isVisible) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting)
        if (isVisible) {
          startLoop()
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(container)

    startLoop()

    return () => {
      isVisible = false
      if (rafId !== null) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointerleave', onPointerLeave)
      dom.removeEventListener('wheel', onWheel)
      gridGeo.dispose()
      gridMat.dispose()
      cards.forEach((c) => {
        c.mesh.geometry.dispose()
        c.mesh.material.dispose()
      })
      textureHandles.forEach((t) => t.dispose())
      renderer.dispose()
      if (dom.parentElement === container) {
        container.removeChild(dom)
      }
    }
  }, [projects, scrollProgressRef])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full touch-pan-y select-none"
      aria-label="Scroll-driven 3D wave project carousel"
    />
  )
}
