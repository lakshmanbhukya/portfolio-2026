'use client'

import { useEffect, useRef, useState } from 'react'
import { createKoi, drawKoi, drawKoiShadow, feed, openWater, scatter, swim, type Ripple, type Spot } from './koi'
import { paintWater, paintCover, paintLight, paintDuckweed, floatDuckweed } from './paint-pond'
import { createMinnows, drawMinnows, scatterMinnows, swimMinnows } from './minnows'
import styles from './pond.module.css'

const detail = 2

function drawRain(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  ctx.fillStyle = '#12385b38'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = '#d7fbff'
  ctx.lineWidth = 0.32
  // Each drop has a staggered cycle and lands in a new location on each pass.
  for (let i = 0; i < width * height / 650; i++) {
    const cycle = time * 1.25 + i * 0.618
    const seed = i + Math.floor(cycle) * 137
    const x = (seed * 0.754878 % 1) * width
    const y = (seed * 0.56984 % 1) * height
    const t = cycle % 1
    ctx.beginPath()
    if (t < 0.25) {
      const fall = (0.25 - t) * 160
      ctx.globalAlpha = 0.38
      ctx.moveTo(x + fall * 0.24, y - fall)
      ctx.lineTo(x + fall * 0.24 + 1.5, y - fall - 6)
    } else {
      const radius = 0.5 + (t - 0.25) * (6 + i % 5)
      ctx.globalAlpha = 0.75 * (1 - t)
      ctx.ellipse(x, y, radius, radius * 0.84, 0, 0, 2 * Math.PI)
    }
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function drawRipple(ctx: CanvasRenderingContext2D, { x, y, age, small, wakeAngle, trail }: Ripple) {
  ctx.strokeStyle = '#edfff2'
  ctx.lineWidth = small ? 0.3 : 0.38
  if (small && !trail && wakeAngle === undefined) {
    // A few air bubbles break the surface as a koi takes a pellet.
    const t = age / 0.52
    ctx.globalAlpha = 1 - t
    for (let i = 0; i < 3; i++) {
      const dx = Math.sin(i * 4) * (1 + 4 * t)
      const dy = -t * (3 + i * 2)
      ctx.beginPath()
      ctx.arc(x + dx, y + dy, 0.55 + i * 0.24, 0, Math.PI * 2)
      ctx.stroke()
    }
  }
  for (let i = 0; i < (small ? 1 : 3); i++) {
    const t = (age - i * 0.15) / (small ? 0.52 : 1.2)
    if (t < 0 || t >= 1) continue
    const radius = 1 + (small ? 8 : 28) * t * (1.6 - 0.6 * t)
    ctx.globalAlpha = (trail ? 0.48 : 0.9) * (1 - t) ** 1.5
    for (const side of [0, Math.PI]) {
      ctx.beginPath()
      if (wakeAngle === undefined) {
        const start = side + t + i
        ctx.arc(x, y, radius, start, start + Math.PI - 0.16)
      } else {
        const center = wakeAngle + (side ? -1.85 : 1.85)
        ctx.arc(x, y, radius, center - 0.42, center + 0.42)
      }
      ctx.stroke()
    }
  }
  ctx.globalAlpha = 1
}

export function PondCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [count, setCount] = useState(0)
  const [eaten, setEaten] = useState(0)
  const [rain, setRain] = useState(false)
  const weather = useRef(false)
  const redraw = useRef<(() => void) | null>(null)

  useEffect(() => {
    weather.current = rain
    redraw.current?.()
  }, [rain])

  useEffect(() => {
    const canvas = ref.current!
    const water = button.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const context = canvas.getContext('2d')
    const scenery = document.createElement('canvas')
    const background = scenery.getContext('2d')
    const cover = document.createElement('canvas')
    const surface = cover.getContext('2d')
    const light = document.createElement('canvas').getContext('2d')
    const floatLayer = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const duckweed = document.createElement('canvas').getContext('2d')
    const swimmers = document.createElement('canvas').getContext('2d')
    if (!context || !background || !surface || !light || !swimmers || !floatLayer || !duckweed) return
    duckweed.canvas.width = 20
    duckweed.canvas.height = 16
    paintDuckweed(duckweed)

    let mask: Uint8ClampedArray
    let hits: Uint8Array
    const spots: Spot[] = []

    let school: ReturnType<typeof createKoi> = []
    let shoals: ReturnType<typeof createMinnows> = []
    let ripples: Ripple[] = []
    let frame = 0
    let previous = 0
    let elapsed = 0
    let lastLight = -1
    let pointer: { x: number, y: number } | undefined
    let cursor: typeof pointer
    let lastRing = 0

    const floatingCover = () => {
      floatLayer.clearRect(0, 0, scenery.width, scenery.height)
      floatDuckweed(floatLayer, duckweed.canvas, elapsed)
    }

    const coverMask = () => {
      const floating = floatLayer.getImageData(0, 0, scenery.width, scenery.height).data
      const combined = mask.slice()
      for (let i = 3; i < combined.length; i += 4) {
        combined[i] = combined[i] >= 200 || floating[i] >= 200 ? 255 : 0
      }
      return combined
    }

    const animate = (time: number) => {
      const seconds = previous ? Math.min((time - previous) / 1000, 0.05) : 0
      previous = time
      if (!motion.matches) elapsed += seconds
      if (!weather.current && elapsed - lastLight >= 0.125) {
        paintLight(light, elapsed)
        lastLight = elapsed
      }
      context.drawImage(scenery, 0, 0)
      if (!weather.current) context.drawImage(light.canvas, 0, 0)
      hits.fill(0)
      if (pointer && cursor) {
        const ease = 1 - Math.exp(-seconds * 15)
        cursor.x += (pointer.x - cursor.x) * ease
        cursor.y += (pointer.y - cursor.y) * ease
        const moving = Math.hypot(pointer.x - cursor.x, pointer.y - cursor.y) > 1
        if (elapsed - lastRing > (moving ? 0.09 : 0.75)) {
          ripples.push({ ...cursor, age: 0, small: true, trail: true })
          lastRing = elapsed
        }
      }
      const bites = swim(school, spots, scenery.width, scenery.height, seconds, motion.matches, ripples, cursor)
      if (bites) setEaten(total => total + bites)
      if (!motion.matches) swimMinnows(shoals, school, scenery.width, scenery.height, elapsed, seconds)
      for (const fish of school) drawKoiShadow(context, fish)
      drawMinnows(context, shoals, elapsed, detail)
      swimmers.clearRect(0, 0, scenery.width, scenery.height)
      // Keep simulation order stable for claims and hit IDs while nearer fish swim above.
      const layers = school.map((fish, i) => ({ fish, id: i + 1 }))
      layers.sort((a, b) => b.fish.depth - a.fish.depth)
      for (const { fish, id } of layers) drawKoi(swimmers, fish, hits, id, detail, elapsed)
      context.drawImage(swimmers.canvas, 0, 0, scenery.width, scenery.height)
      if (weather.current) drawRain(context, scenery.width, scenery.height, elapsed)
      for (const ripple of ripples) {
        ripple.age += seconds
        if (ripple.age < (ripple.small ? 0.52 : 1.5)) drawRipple(context, ripple)
      }
      while (ripples.length && ripples[0].age >= 1.5) ripples.shift()
      for (const spot of spots) {
        for (const pellet of spot.pellets) {
          const x = Math.round(pellet.x * detail) / detail
          const y = Math.round(pellet.y * detail) / detail
          context.fillStyle = '#97672f'
          context.fillRect(x - 0.5, y, 1.5, 1)
          context.fillStyle = '#ffda79'
          context.fillRect(x, y - 0.5, 1, 1)
          context.fillStyle = '#fff1ac'
          context.fillRect(x, y - 0.5, 0.5, 0.5)
        }
      }
      context.drawImage(cover, 0, 0)
      floatingCover()
      context.drawImage(floatLayer.canvas, 0, 0)
      if (!motion.matches || spots.length) {
        frame = requestAnimationFrame(animate)
      }
    }

    const leave = () => {
      pointer = cursor = undefined
    }

    const hover = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointer = {
        x: (event.clientX - rect.left) * scenery.width / rect.width,
        y: (event.clientY - rect.top) * scenery.height / rect.height,
      }
      if (!cursor) {
        cursor = { ...pointer }
        lastRing = -1
      }
    }

    const syncVisibility = () => {
      cancelAnimationFrame(frame)
      leave()
      if (motion.matches) ripples = []
      previous = 0
      if (!document.hidden && school.length) frame = requestAnimationFrame(animate)
    }

    const dropFood = (event: MouseEvent) => {
      if (!school.length) return
      const rect = canvas.getBoundingClientRect()
      const x = scenery.width * (event.detail ? (event.clientX - rect.left) / rect.width : 0.5)
      const y = scenery.height * (event.detail ? (event.clientY - rect.top) / rect.height : 0.5)
      const pixel = Math.floor(y) * scenery.width + Math.floor(x)
      const currentMask = coverMask()
      const hit = event.detail && !currentMask[pixel * 4 + 3] ? school[hits[pixel] - 1] : null
      if (!motion.matches) scatterMinnows(shoals, { x, y })
      if (hit) {
        if (!motion.matches) scatter(school, hit, { x, y })
        return
      }
      spots.push(feed(x, y, scenery.width, scenery.height, currentMask))
      if (motion.matches) syncVisibility()
      else ripples.push({ x, y, age: 0 })
    }

    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (!contentRect.width || !contentRect.height) return
      // Match the viewport with square pixels and enough room for the koi to turn.
      const ratio = contentRect.width / contentRect.height
      const height = Math.max(161, Math.round((ratio < 1 ? 138 : 240) / ratio))
      const width = Math.round(height * ratio)
      if (school.length && scenery.width === width && scenery.height === height) return
      // Mobile browser bars can resize the water mid-feed. Only restart
      // the school when switching between portrait and landscape artwork.
      const keepSchool = school.length && (height > width) === (scenery.height > scenery.width)
      const next = keepSchool ? school : createKoi(width, height)
      const scaleX = width / scenery.width
      const scaleY = height / scenery.height
      const resizePoint = (point: { x: number, y: number }) => {
        point.x *= scaleX
        point.y *= scaleY
      }
      ripples.forEach(resizePoint)
      leave()
      scenery.width = cover.width = light.canvas.width = floatLayer.canvas.width = width
      swimmers.canvas.width = width * detail
      scenery.height = cover.height = light.canvas.height = floatLayer.canvas.height = height
      swimmers.canvas.height = height * detail
      swimmers.scale(detail, detail)
      // Keep the pixel artwork crisp while drawing wave fronts at screen resolution.
      canvas.width = Math.round(contentRect.width)
      canvas.height = Math.round(contentRect.height)
      context.scale(canvas.width / width, canvas.height / height)
      context.imageSmoothingEnabled = false
      lastLight = -1
      paintWater(background)
      paintCover(surface)
      mask = surface.getImageData(0, 0, width, height).data
      floatingCover()
      const currentMask = coverMask()
      hits = new Uint8Array(width * height)
      for (const spot of spots) {
        const center = openWater(spot.x * scaleX, spot.y * scaleY, width, height, currentMask)
        spot.x = center.x
        spot.y = center.y
        if (!keepSchool) {
          for (const pellet of spot.pellets) pellet.owner = undefined
        }
      }
      if (keepSchool) {
        for (const fish of school) {
          fish.spine.forEach(resizePoint)
          if (fish.target) resizePoint(fish.target)
          if (fish.interest && !fish.interest.pellets.length) {
            fish.interest = null
            fish.pass = 0
            fish.target = null
          }
        }
        for (const shoal of shoals) shoal.members.forEach(resizePoint)
      } else {
        shoals = createMinnows(width, height)
      }
      school = next
      setCount(school.length)
      if (!keepSchool || motion.matches) syncVisibility()
    })
    observer.observe(canvas)
    redraw.current = syncVisibility
    water.addEventListener('click', dropFood)
    water.addEventListener('pointermove', hover)
    water.addEventListener('pointerleave', leave)
    motion.addEventListener('change', syncVisibility)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      redraw.current = null
      cancelAnimationFrame(frame)
      water.removeEventListener('click', dropFood)
      water.removeEventListener('pointermove', hover)
      water.removeEventListener('pointerleave', leave)
      motion.removeEventListener('change', syncVisibility)
      document.removeEventListener('visibilitychange', syncVisibility)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <button ref={button} type="button" className={styles.water} aria-label="Feed the koi">
        <canvas ref={ref} aria-hidden="true" />
      </button>
      <div className={styles.hint}>
        <strong>
          <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
            <path fill="currentColor" d="M1 3 6 6Q14 -2 21 8Q14 18 6 10L1 13 2 8Z" />
            <circle cx="16" cy="7" r="1.2" fill="#103d44" />
          </svg>
          {count} koi
        </strong>
        <span className={styles.actions}>
          <span>Tap water to feed · Tap a koi to scatter</span>
          <span>Enter or Space to feed</span>
        </span>
        <span className={styles.food}>{eaten} {eaten === 1 ? 'pellet' : 'pellets'} eaten</span>
      </div>
      <button type="button" className={styles.rain} aria-pressed={rain} onClick={() => setRain(!rain)}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M5 15a4 4 0 0 1 1-8 6 6 0 0 1 11.6 1A3.5 3.5 0 0 1 19 15M9 14l-2 5m6-4-2 6m6-7-2 5" />
        </svg>
        Rain
      </button>
    </>
  )
}
