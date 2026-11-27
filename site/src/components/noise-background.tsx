import { useEffect, useRef } from "react"

/** Distance between specks, in CSS pixels. Smaller is denser. */
const SPACING = 5
/** Share of specks that stay faintly visible when nothing is happening. */
const AMBIENT = 0.012

const TRAIL_RADIUS = 120
/** Time for a lit speck to lose half its brightness, in ms. */
const TRAIL_HALF_LIFE = 380

/** Each click picks a ring size at random between these two, in pixels. */
const WAVE_MIN_RADIUS = 60
/** No speck is ever drawn further than this from the click. */
const WAVE_MAX_REACH = 350
const WAVE_WIDTH = 10
/** How far the wave pushes specks outward, in pixels. */
const WAVE_PUSH = 3
/** Share of specks the wave lights up. */
const WAVE_DENSITY = 0.35
/** The ring's centre line stops short, leaving room for its width and push. */
const WAVE_MAX_RADIUS = WAVE_MAX_REACH - WAVE_WIDTH - WAVE_PUSH - 2

type Wave = { x: number; y: number; start: number; radius: number; duration: number }

/**
 * Full-window grain that glitters around the pointer and ripples on click.
 * The animation loop only runs while something is moving.
 */
export function NoiseBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const ambient = document.createElement("canvas")

    let width = 0
    let height = 0
    // Specks are drawn on whole device pixels so their edges stay crisp.
    let ratio = 1
    let small = 1
    let large = 2
    let columns = 0
    let rows = 0
    let color = ""
    // One entry per speck.
    let xs = new Float32Array()
    let ys = new Float32Array()
    let seed = new Float32Array()
    let energy = new Float32Array()
    const lit = new Set<number>()
    let waves: Wave[] = []
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    let lastTime = 0

    /** Calls back for every speck in the square around a point. */
    const around = (x: number, y: number, radius: number, visit: (i: number) => void) => {
      const left = Math.max(0, Math.floor((x - radius) / SPACING))
      const right = Math.min(columns - 1, Math.ceil((x + radius) / SPACING))
      const top = Math.max(0, Math.floor((y - radius) / SPACING))
      const bottom = Math.min(rows - 1, Math.ceil((y + radius) / SPACING))
      for (let row = top; row <= bottom; row++) {
        for (let column = left; column <= right; column++) visit(row * columns + column)
      }
    }

    const speck = (x: number, y: number, size: number, alpha: number, target = ctx) => {
      target.globalAlpha = Math.min(alpha, 1)
      target.fillRect(Math.round(x * ratio), Math.round(y * ratio), size, size)
    }

    const draw = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 16
      lastTime = time

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1
      ctx.drawImage(ambient, 0, 0)
      ctx.fillStyle = color

      const decay = Math.pow(0.5, elapsed / TRAIL_HALF_LIFE)
      for (const i of lit) {
        energy[i] *= decay
        if (energy[i] < 0.03) {
          energy[i] = 0
          lit.delete(i)
          continue
        }
        const twinkle = 0.7 + 0.3 * Math.sin(time * 0.012 + seed[i] * 40)
        speck(xs[i], ys[i], seed[i] > 0.85 ? large : small, energy[i] * twinkle * 1.2)
      }

      waves = waves.filter((wave) => time - wave.start < wave.duration)
      for (const wave of waves) {
        const progress = Math.max(0, time - wave.start) / wave.duration
        const radius = wave.radius * (1 - Math.pow(1 - progress, 3))
        const fade = 1 - progress
        around(wave.x, wave.y, radius + WAVE_WIDTH, (i) => {
          if (seed[i] > WAVE_DENSITY) return
          const dx = xs[i] - wave.x
          const dy = ys[i] - wave.y
          const distance = Math.hypot(dx, dy)
          const closeness = 1 - Math.abs(distance - radius) / WAVE_WIDTH
          if (closeness <= 0 || distance === 0) return
          const push = (WAVE_PUSH * closeness * fade) / distance
          speck(xs[i] + dx * push, ys[i] + dy * push, small, closeness * fade * 1.5)
        })
      }

      if (lit.size || waves.length) frame = requestAnimationFrame(draw)
      else {
        frame = 0
        lastTime = 0
      }
    }

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    /** Rebuilds the speck field for the current size and theme. */
    const build = () => {
      ratio = window.devicePixelRatio || 1
      small = Math.max(1, Math.floor(ratio))
      large = small + 1
      width = window.innerWidth
      height = window.innerHeight
      color = getComputedStyle(canvas).color
      for (const surface of [canvas, ambient]) {
        surface.width = Math.ceil(width * ratio)
        surface.height = Math.ceil(height * ratio)
      }
      // One canvas pixel per screen pixel: any scaling would blur the specks.
      canvas.style.width = `${canvas.width / ratio}px`
      canvas.style.height = `${canvas.height / ratio}px`

      columns = Math.ceil(width / SPACING)
      rows = Math.ceil(height / SPACING)
      const count = columns * rows
      xs = new Float32Array(count)
      ys = new Float32Array(count)
      seed = new Float32Array(count)
      energy = new Float32Array(count)
      lit.clear()
      waves = []

      const still = ambient.getContext("2d")!
      still.fillStyle = color
      for (let i = 0; i < count; i++) {
        xs[i] = ((i % columns) + Math.random()) * SPACING
        ys[i] = (Math.floor(i / columns) + Math.random()) * SPACING
        seed[i] = Math.random()
        if (Math.random() < AMBIENT) {
          speck(xs[i], ys[i], small, 0.15 + Math.random() * 0.35, still)
        }
      }
      wake()
    }

    /** Lights up a random scatter of specks, densest at the centre. */
    const stir = (x: number, y: number) => {
      around(x, y, TRAIL_RADIUS, (i) => {
        const closeness = 1 - Math.hypot(xs[i] - x, ys[i] - y) / TRAIL_RADIUS
        if (closeness <= 0 || Math.random() > closeness * closeness * 0.22) return
        energy[i] = Math.max(energy[i], closeness * (0.35 + Math.random() * 0.75))
        lit.add(i)
      })
    }

    const onMove = (event: PointerEvent) => {
      if (reducedMotion.matches) return
      const next = { x: event.clientX, y: event.clientY }
      const from = pointer ?? next
      // Fill the gaps so fast movements still leave an unbroken trail.
      const steps = Math.max(1, Math.min(24, Math.ceil(Math.hypot(next.x - from.x, next.y - from.y) / 24)))
      for (let step = 1; step <= steps; step++) {
        const t = step / steps
        stir(from.x + (next.x - from.x) * t, from.y + (next.y - from.y) * t)
      }
      pointer = next
      wake()
    }

    const onDown = (event: PointerEvent) => {
      if (reducedMotion.matches || event.button !== 0) return
      const radius = WAVE_MIN_RADIUS + Math.random() * (WAVE_MAX_RADIUS - WAVE_MIN_RADIUS)
      waves.push({
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        radius,
        // Bigger rings take a little longer, so they don't race outward.
        duration: 500 + radius * 1.5,
      })
      if (waves.length > 5) waves.shift()
      wake()
    }

    const forget = () => {
      pointer = null
    }

    build()
    const onResize = () => {
      const changed =
        window.innerWidth !== width ||
        window.innerHeight !== height ||
        (window.devicePixelRatio || 1) !== ratio
      if (changed) build()
    }
    window.addEventListener("resize", onResize)
    // The speck colour follows the theme class on <html>.
    const theme = new MutationObserver(build)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointercancel", forget)
    window.addEventListener("pointerup", forget)
    document.documentElement.addEventListener("pointerleave", forget)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", onResize)
      theme.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointercancel", forget)
      window.removeEventListener("pointerup", forget)
      document.documentElement.removeEventListener("pointerleave", forget)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 -z-10 text-foreground"
    />
  )
}
