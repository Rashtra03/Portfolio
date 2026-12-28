import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/* ------------------------------------------------------------------ */
/*  Shaders                                                            */
/* ------------------------------------------------------------------ */

const v = `varying vec2 vUv; void main() { vUv=uv; gl_Position=vec4(position, 1.); }`
const p = `precision highp float;`
const s = `precision mediump sampler2D;`

const shaders = {
  splat: [
    v,
    `${p} ${s}
    uniform sampler2D uTarget; uniform float aspectRatio, radius; uniform
    vec3 color; uniform vec2 point; varying vec2 vUv;
    void main() { vec2 p=vUv-point; p.x*=aspectRatio; gl_FragColor= vec4
    (texture2D(uTarget, vUv).xyz+exp(-dot(p,p)/radius)*color, 1.); }`,
  ],

  advection: [
    v,
    `${p} ${s}
    uniform sampler2D uVelocity, uSource; uniform vec2 texelSize; uniform
    float dt, dissipation; varying vec2 vUv;
    void main() { gl_FragColor= vec4(dissipation*texture2D(uSource,
    vUv-dt*texture2D(uVelocity, vUv).xy*texelSize).rgb,1.); }`,
  ],

  divergence: [
    v,
    `${p} ${s}
    uniform sampler2D uVelocity; uniform vec2 texelSize; varying vec2 vUv;
    vec2 vel(vec2 uv) { vec2 e=vec2(1.); if(uv.x<0.){uv.x=0.;e.x=-1.;} if(uv.
    x>1.){uv.x=1.;e.x=-1.;} if(uv.y<0.){uv.y=0.;e.y=-1.;} if(uv.
    y>1.){uv.y=1.;e.y=-1.;} return e*texture2D(uVelocity, uv).xy; }
    void main() { vec2 L=vUv-vec2(texelSize.x, 0.), R=vUv+vec2(texelSize.x, 0.),
    T=vUv+vec2(0., texelSize.y), B=vUv-vec2(0., texelSize.y); gl_FragColor=vec4
    (.5*(vel(R).x-vel(L).x+vel(T).y-vel(B).y), 0., 0., 1.); }`,
  ],

  curl: [
    v,
    `${p} ${s}
    uniform sampler2D uVelocity; uniform vec2 texelSize; varying vec2 vUv;
    void main() { vec2 L=vUv-vec2(texelSize.x, 0.), R=vUv+vec2(texelSize.x, 0.),
    T=vUv+vec2(0., texelSize.y), B=vUv-vec2(0., texelSize.y); gl_FragColor=vec4
    (texture2D(uVelocity, R).y-texture2D(uVelocity, L).y-texture2D(uVelocity,
    T).x+texture2D(uVelocity, B).x, 0., 0., 1.); }`,
  ],

  vorticity: [
    v,
    `${p} ${s}
    uniform sampler2D uVelocity, uCurl; uniform vec2 texelSize; uniform float
    curlStrength,dt; varying vec2 vUv;
    void main() { vec2 L=vUv-vec2(texelSize.x, 0.), R=vUv+vec2(texelSize.x, 0.),
    T=vUv+vec2(0., texelSize.y), B=vUv-vec2(0., texelSize.y); vec2 f=normalize
    (vec2(abs(texture2D(uCurl, T).x)-abs(texture2D(uCurl, B).x), abs(texture2D
    (uCurl, R).x)-abs(texture2D(uCurl, L).x))+.0001)*curlStrength*texture2D
    (uCurl, vUv).x; gl_FragColor= vec4(texture2D(uVelocity, vUv).xy+f*dt, 0.,
    1.); }`,
  ],

  pressure: [
    v,
    `${p} ${s}
    uniform sampler2D uPressure, uDivergence; uniform vec2 texelSize; varying
    vec2 vUv;
    void main() { vec2 L=clamp(vUv-vec2(texelSize.x, 0.), 0., 1.), R=clamp(vUv
    +vec2(texelSize.x, 0.), 0., 1.), T=clamp(vUv+vec2(0., texelSize.y), 0., 1.),
    B=clamp(vUv-vec2(0., texelSize.y), 0., 1.); gl_FragColor= vec4((texture2D
    (uPressure, L).x+texture2D(uPressure, R).x+texture2D(uPressure, T).x
    +texture2D(uPressure, B).x-texture2D(uDivergence, vUv).x)*.25, 0., 0., 1.); }`,
  ],

  gradientSubtract: [
    v,
    `${p} ${s}
    uniform sampler2D uPressure, uVelocity; uniform vec2 texelSize; varying
    vec2 vUv;
    void main() { float pL=texture2D(uPressure, clamp(vUv-vec2(texelSize.x,0.),
    0., 1.)).x, pR=texture2D(uPressure, clamp(vUv+vec2(texelSize.x, 0.), 0., 1.)).
    x, pT=texture2D(uPressure, clamp(vUv+vec2(0., texelSize.y), 0.,1.)).x,
    pB=texture2D(uPressure, clamp(vUv-vec2(0., texelSize.y), 0., 1.)).x;
    gl_FragColor=vec4(texture2D(uVelocity, vUv).xy-vec2(pR-pL, pT-pB), 0.,1.); }`,
  ],

  clear: [
    v,
    `${p} ${s}
    uniform sampler2D uTexture; uniform float value; varying vec2 vUv;
    void main() { gl_FragColor=value*texture2D(uTexture, vUv); }`,
  ],

  display: [
    v,
    `${p} ${s}
    uniform sampler2D uTexture; uniform float threshold, edgeSoftness;
    uniform vec3 inkColor; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(uTexture, vUv).rgb;
      float d = clamp(length(c), 0.0, 1.0);
      float val = edgeSoftness > 0.0 ? smoothstep(threshold - edgeSoftness * 0.5, threshold + edgeSoftness * 0.5, d) : step(threshold, d);
      gl_FragColor = vec4(inkColor * val, 1.0);
    }`,
  ],
}

/* ------------------------------------------------------------------ */
/*  Interfaces & Types                                                 */
/* ------------------------------------------------------------------ */

export interface FluidConfig {
  simResolution: number
  dyeResolution: number
  curl: number
  pressureIterations: number
  velocityDissipation: number
  dyeDissipation: number
  splatRadius: number
  forceStrength: number
  pressureDecay: number
  threshold: number
  edgeSoftness: number
  inkColor: THREE.Color
}

interface DoubleRenderTarget {
  read: THREE.WebGLRenderTarget
  write: THREE.WebGLRenderTarget
  swap: () => void
}

/* ------------------------------------------------------------------ */
/*  Simulation Engine Class                                            */
/* ------------------------------------------------------------------ */

class FluidSimulationEngine {
  config: FluidConfig
  canvas!: HTMLCanvasElement
  container!: HTMLElement
  renderer!: THREE.WebGLRenderer
  dpr: number = 1
  width: number = 1
  height: number = 1
  scene!: THREE.Scene
  camera!: THREE.OrthographicCamera
  quad!: THREE.Mesh
  geometry!: THREE.PlaneGeometry
  simSize!: { w: number; h: number }
  dyeSize!: { w: number; h: number }
  velocity!: DoubleRenderTarget
  dye!: DoubleRenderTarget
  divergence!: THREE.WebGLRenderTarget
  curl!: THREE.WebGLRenderTarget
  pressure!: DoubleRenderTarget
  material!: Record<string, THREE.ShaderMaterial>
  mouse!: { x: number; y: number; velocityX: number; velocityY: number; moved: boolean; firstMove: boolean }

  private _running: boolean = true
  private _visible: boolean = true
  private _rafId: number | null = null
  private _lastTime: number = performance.now()
  private _resizeObserver!: ResizeObserver
  private _intersectionObserver!: IntersectionObserver
  private _onMouseMove!: (e: MouseEvent) => void
  private _onTouchMove!: (e: TouchEvent) => void
  private _onPointerDown!: (e: PointerEvent) => void
  private _onMouseLeave!: () => void

  constructor(canvas: HTMLCanvasElement, config: FluidConfig) {
    this.config = config
    this.container = canvas.parentElement || document.documentElement
    this._setupRenderer(canvas)
    this._setupScene()
    this._setupTargets()
    this._setupMaterials()
    this._clearTargets()
    this._setupInput()
    this._setupVisibility()
    this._seedIntroSplats()
    this._loop()
  }

  private _getBounds() {
    const rect = this.container.getBoundingClientRect()
    return {
      width: Math.max(rect.width, 1),
      height: Math.max(rect.height, 1),
      rect,
    }
  }

  private _setupRenderer(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    const { width, height } = this._getBounds()
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    })
    this.dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.renderer.setPixelRatio(this.dpr)
    this.renderer.setSize(width, height, false)
    this.width = width * this.dpr
    this.height = height * this.dpr

    this._resizeObserver = new ResizeObserver(() => {
      const next = this._getBounds()
      this.dpr = Math.min(window.devicePixelRatio || 1, 2)
      this.renderer.setPixelRatio(this.dpr)
      this.renderer.setSize(next.width, next.height, false)
      this.width = next.width * this.dpr
      this.height = next.height * this.dpr
    })
    this._resizeObserver.observe(this.container)
  }

  private _setupScene() {
    this.scene = new THREE.Scene()
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.geometry = new THREE.PlaneGeometry(2, 2)
    this.quad = new THREE.Mesh(this.geometry)
    this.scene.add(this.quad)
  }

  private _setupTargets() {
    const { simResolution: simRes, dyeResolution: dyeRes } = this.config
    const aspect = this.width / this.height || 1
    const options: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false,
    }
    const single = (w: number, h: number) => new THREE.WebGLRenderTarget(Math.max(w, 1), Math.max(h, 1), options)
    const double = (w: number, h: number): DoubleRenderTarget => {
      let read = single(w, h)
      let write = single(w, h)
      return {
        get read() {
          return read
        },
        get write() {
          return write
        },
        swap() {
          const temp = read
          read = write
          write = temp
        },
      }
    }

    this.simSize = { w: simRes, h: Math.round(simRes / aspect) }
    this.dyeSize = { w: dyeRes, h: Math.round(dyeRes / aspect) }
    this.velocity = double(this.simSize.w, this.simSize.h)
    this.dye = double(this.dyeSize.w, this.dyeSize.h)
    this.divergence = single(this.simSize.w, this.simSize.h)
    this.curl = single(this.simSize.w, this.simSize.h)
    this.pressure = double(this.simSize.w, this.simSize.h)
  }

  private _setupMaterials() {
    const make = ([vert, frag]: [string, string], uniforms: Record<string, THREE.IUniform>) =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms,
      })
    const tex = () => ({ value: null as THREE.Texture | null })
    const num = (val = 0) => ({ value: val })
    const vec2 = () => ({ value: new THREE.Vector2() })

    this.material = {
      splat: make(shaders.splat as [string, string], {
        uTarget: tex(),
        aspectRatio: num(),
        radius: num(),
        color: { value: new THREE.Vector3() },
        point: { value: new THREE.Vector2() },
      }),
      advection: make(shaders.advection as [string, string], {
        uVelocity: tex(),
        uSource: tex(),
        texelSize: vec2(),
        dt: num(),
        dissipation: num(),
      }),
      divergence: make(shaders.divergence as [string, string], {
        uVelocity: tex(),
        texelSize: vec2(),
      }),
      curl: make(shaders.curl as [string, string], { uVelocity: tex(), texelSize: vec2() }),
      vorticity: make(shaders.vorticity as [string, string], {
        uVelocity: tex(),
        uCurl: tex(),
        texelSize: vec2(),
        curlStrength: num(),
        dt: num(),
      }),
      pressure: make(shaders.pressure as [string, string], {
        uPressure: tex(),
        uDivergence: tex(),
        texelSize: vec2(),
      }),
      gradientSubtract: make(shaders.gradientSubtract as [string, string], {
        uPressure: tex(),
        uVelocity: tex(),
        texelSize: vec2(),
      }),
      clear: make(shaders.clear as [string, string], { uTexture: tex(), value: num() }),
      display: make(shaders.display as [string, string], {
        uTexture: tex(),
        threshold: num(),
        edgeSoftness: num(),
        inkColor: { value: new THREE.Color() },
      }),
    }
  }

  private _clearTargets() {
    const clear = (rt: THREE.WebGLRenderTarget) => {
      this._set(this.material.clear, { uTexture: rt.texture, value: 0 })
      this._pass(this.material.clear, rt)
    }
    clear(this.velocity.read)
    clear(this.velocity.write)
    clear(this.dye.read)
    clear(this.dye.write)
    clear(this.pressure.read)
    clear(this.pressure.write)
    clear(this.divergence)
    clear(this.curl)
  }

  private _seedIntroSplats() {
    // Gentle opening ink bloom across the hero headline area
    const w = this.width
    const h = this.height
    this._splat(w * 0.34, h * 0.48, 22, -6)
    this._splat(w * 0.66, h * 0.52, -22, 6)
  }

  private _toLocalPoint(clientX: number, clientY: number) {
    const rect = this.container.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      return null
    }
    return { px: x * this.dpr, py: y * this.dpr }
  }

  private _setupInput() {
    this.mouse = { x: 0, y: 0, velocityX: 0, velocityY: 0, moved: false, firstMove: true }

    const onMove = (clientX: number, clientY: number) => {
      if (!this._visible) return
      const local = this._toLocalPoint(clientX, clientY)
      if (!local) {
        this.mouse.firstMove = true
        return
      }
      if (this.mouse.firstMove) {
        this.mouse.x = local.px
        this.mouse.y = local.py
        this.mouse.firstMove = false
        return
      }
      const dx = (local.px - this.mouse.x) * this.config.forceStrength
      const dy = (local.py - this.mouse.y) * this.config.forceStrength
      // Clamp extreme jump velocities when cursor re-enters fast
      const maxVel = 180
      this.mouse.velocityX = Math.max(-maxVel, Math.min(maxVel, dx))
      this.mouse.velocityY = Math.max(-maxVel, Math.min(maxVel, dy))
      this.mouse.x = local.px
      this.mouse.y = local.py
      this.mouse.moved = true
    }

    const onClick = (clientX: number, clientY: number) => {
      if (!this._visible) return
      const local = this._toLocalPoint(clientX, clientY)
      if (!local) return
      const angle = Math.random() * Math.PI * 2
      const force = 22.0
      this._splat(local.px, local.py, Math.cos(angle) * force, Math.sin(angle) * force)
    }

    this._onMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY)
    this._onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        onMove(e.touches[0].clientX, e.touches[0].clientY)
      }
    }
    this._onPointerDown = (e: PointerEvent) => onClick(e.clientX, e.clientY)
    this._onMouseLeave = () => {
      this.mouse.firstMove = true
    }

    this.container.addEventListener('mousemove', this._onMouseMove)
    this.container.addEventListener('mouseleave', this._onMouseLeave)
    this.container.addEventListener('touchmove', this._onTouchMove, { passive: true })
    this.container.addEventListener('pointerdown', this._onPointerDown)
  }

  private _setupVisibility() {
    this._intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        const nextVisible = Boolean(entry?.isIntersecting)
        if (nextVisible === this._visible) return
        this._visible = nextVisible
        if (!this._visible) {
          this.mouse.firstMove = true
          this.mouse.moved = false
          if (this._rafId !== null) {
            cancelAnimationFrame(this._rafId)
            this._rafId = null
          }
        } else {
          this._lastTime = performance.now()
          this._loop()
        }
      },
      { threshold: 0.01 },
    )
    this._intersectionObserver.observe(this.container)
  }

  private _pass(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    this.quad.material = material
    this.renderer.setRenderTarget(target)
    this.renderer.render(this.scene, this.camera)
  }

  private _set(material: THREE.ShaderMaterial, values: Record<string, unknown>) {
    Object.entries(values).forEach(([key, val]) => {
      if (material.uniforms[key]) {
        material.uniforms[key].value = val
      }
    })
    return material
  }

  private _splat(x: number, y: number, velocityX: number, velocityY: number) {
    const { material: m, velocity: vel, dye, width, height, config: c } = this
    if (width <= 0 || height <= 0) return

    this._set(m.splat, {
      aspectRatio: width / height,
      point: new THREE.Vector2(x / width, 1 - y / height),
      radius: c.splatRadius / 100,
    })
    this._set(m.splat, {
      uTarget: vel.read.texture,
      color: new THREE.Vector3(velocityX, -velocityY, 0),
    })
    this._pass(m.splat, vel.write)
    vel.swap()

    this._set(m.splat, {
      uTarget: dye.read.texture,
      color: new THREE.Vector3(3.2, 3.2, 3.2),
    })
    this._pass(m.splat, dye.write)
    dye.swap()
  }

  private _simulate(dt: number) {
    const {
      material: m,
      velocity: vel,
      dye,
      divergence: div,
      curl,
      pressure: pres,
      simSize,
      dyeSize,
      config: c,
    } = this
    const simTexel = new THREE.Vector2(1 / simSize.w, 1 / simSize.h)

    // 1. Compute curl field (previously missing!)
    this._pass(
      this._set(m.curl, {
        uVelocity: vel.read.texture,
        texelSize: simTexel,
      }),
      curl,
    )

    // 2. Apply vorticity confinement for crisp organic swirls
    this._pass(
      this._set(m.vorticity, {
        uVelocity: vel.read.texture,
        uCurl: curl.texture,
        texelSize: simTexel,
        curlStrength: c.curl,
        dt,
      }),
      vel.write,
    )
    vel.swap()

    // 3. Divergence
    this._pass(
      this._set(m.divergence, {
        uVelocity: vel.read.texture,
        texelSize: simTexel,
      }),
      div,
    )

    // 4. Pressure decay
    this._pass(
      this._set(m.clear, {
        uTexture: pres.read.texture,
        value: c.pressureDecay,
      }),
      pres.write,
    )
    pres.swap()

    // 5. Jacobi pressure solve
    this._set(m.pressure, { uDivergence: div.texture, texelSize: simTexel })
    for (let i = 0; i < c.pressureIterations; i++) {
      m.pressure.uniforms.uPressure.value = pres.read.texture
      this._pass(m.pressure, pres.write)
      pres.swap()
    }

    // 6. Subtract pressure gradient
    this._pass(
      this._set(m.gradientSubtract, {
        uPressure: pres.read.texture,
        uVelocity: vel.read.texture,
        texelSize: simTexel,
      }),
      vel.write,
    )
    vel.swap()

    // 7. Advect velocity
    this._set(m.advection, {
      uVelocity: vel.read.texture,
      uSource: vel.read.texture,
      texelSize: simTexel,
      dt,
      dissipation: c.velocityDissipation,
    })
    this._pass(m.advection, vel.write)
    vel.swap()

    // 8. Advect dye
    this._set(m.advection, {
      uVelocity: vel.read.texture,
      uSource: dye.read.texture,
      texelSize: new THREE.Vector2(1 / dyeSize.w, 1 / dyeSize.h),
      dt,
      dissipation: c.dyeDissipation,
    })
    this._pass(m.advection, dye.write)
    dye.swap()
  }

  private _render() {
    this._pass(
      this._set(this.material.display, {
        uTexture: this.dye.read.texture,
        threshold: this.config.threshold,
        edgeSoftness: this.config.edgeSoftness,
        inkColor: this.config.inkColor,
      }),
      null,
    )
  }

  private _loop() {
    if (!this._running || !this._visible || this._rafId !== null) return
    const tick = () => {
      this._rafId = null
      if (!this._running || !this._visible) return
      const now = performance.now()
      const dt = Math.min((now - this._lastTime) / 1000, 0.016)
      this._lastTime = now
      if (this.mouse.moved) {
        this._splat(this.mouse.x, this.mouse.y, this.mouse.velocityX, this.mouse.velocityY)
        this.mouse.moved = false
      }
      this._simulate(dt)
      this._render()
      this._rafId = requestAnimationFrame(tick)
    }
    this._rafId = requestAnimationFrame(tick)
  }

  destroy() {
    this._running = false
    if (this._rafId !== null) cancelAnimationFrame(this._rafId)
    this._resizeObserver.disconnect()
    this._intersectionObserver.disconnect()
    this.container.removeEventListener('mousemove', this._onMouseMove)
    this.container.removeEventListener('mouseleave', this._onMouseLeave)
    this.container.removeEventListener('touchmove', this._onTouchMove)
    this.container.removeEventListener('pointerdown', this._onPointerDown)
    this.geometry.dispose()
    ;[this.velocity, this.dye, this.pressure].forEach((rt) => {
      rt.read.dispose()
      rt.write.dispose()
    })
    this.divergence.dispose()
    this.curl.dispose()
    Object.values(this.material).forEach((mat) => mat.dispose())
    this.renderer.dispose()
  }
}

/* ------------------------------------------------------------------ */
/*  React component                                                    */
/* ------------------------------------------------------------------ */

export function FluidCursor({ config: customConfig }: { config?: Partial<FluidConfig> }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const simRef = useRef<FluidSimulationEngine | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const defaultConfig: FluidConfig = {
      simResolution: 192,
      dyeResolution: 768,
      curl: 32,
      pressureIterations: 32,
      velocityDissipation: 0.975,
      dyeDissipation: 0.962,
      splatRadius: 0.34,
      forceStrength: 9.5,
      pressureDecay: 0.8,
      threshold: 0.14,
      edgeSoftness: 0.03,
      inkColor: new THREE.Color(1, 1, 1),
    }

    const mergedConfig = { ...defaultConfig, ...customConfig }
    simRef.current = new FluidSimulationEngine(canvasRef.current, mergedConfig)

    return () => {
      simRef.current?.destroy()
      simRef.current = null
    }
  }, [customConfig])

  return (
    <canvas
      ref={canvasRef}
      id="fluid"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-20 mix-blend-difference"
    />
  )
}
