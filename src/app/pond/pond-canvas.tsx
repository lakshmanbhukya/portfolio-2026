'use client'

import { useEffect, useRef } from 'react'
import { createKoi, drawKoi, drawKoiShadow, feed, openWater, scatter, swim, type Ripple, type Spot } from './koi'
import { paintWater, paintCover, paintLight, paintDuckweed, floatDuckweed } from './paint-pond'
import { createMinnows, drawMinnows, scatterMinnows, swimMinnows } from './minnows'
import styles from './pond.module.css'

const detail = 2

function drawRipple(ctx: CanvasRenderingContext2D, { x, y, age, small, wakeAngle }: Ripple) {
  ctx.fillStyle = '#edfff2'
  for (const radius of small ? [2 + age * 11] : [3 + age * 18, age * 18 - 3]) {
    if (radius <= 0) continue
    ctx.globalAlpha = 0.65 * (1 - age / (small ? 0.52 : 1.5))
    for (let a = 0; a < Math.PI * 2; a += 0.95 / radius) {
      if (wakeAngle !== undefined) {
        if (Math.abs(Math.cos(a - wakeAngle) + 0.25) > 0.39) continue
      } else if (Math.sin(a * 4 + radius * 0.2) < (small ? -0.4 : age * 0.7 - 1)) continue
      ctx.fillRect(Math.round((x + Math.cos(a) * radius) * detail) / detail, Math.round((y + Math.sin(a) * radius) * detail) / detail, 0.5, 0.5)
    }
  }
  ctx.globalAlpha = 1
}

export function PondCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const button = useRef<HTMLButtonElement>(null)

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
      if (elapsed - lastLight >= 0.125) {
        paintLight(light, elapsed)
        lastLight = elapsed
      }
      context.drawImage(scenery, 0, 0)
      context.drawImage(light.canvas, 0, 0)
      hits.fill(0)
      swim(school, spots, scenery.width, scenery.height, seconds, motion.matches, ripples)
      if (!motion.matches) swimMinnows(shoals, school, scenery.width, scenery.height, elapsed, seconds)
      for (const fish of school) drawKoiShadow(context, fish)
      drawMinnows(context, shoals, elapsed, detail)
      swimmers.clearRect(0, 0, scenery.width, scenery.height)
      // Keep simulation order stable for claims and hit IDs while nearer fish swim above.
      const layers = school.map((fish, i) => ({ fish, id: i + 1 }))
      layers.sort((a, b) => b.fish.depth - a.fish.depth)
      for (const { fish, id } of layers) drawKoi(swimmers, fish, hits, id, detail, elapsed)
      context.drawImage(swimmers.canvas, 0, 0, scenery.width, scenery.height)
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

    const syncVisibility = () => {
      cancelAnimationFrame(frame)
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
      scenery.width = cover.width = light.canvas.width = floatLayer.canvas.width = width
      swimmers.canvas.width = width * detail
      scenery.height = cover.height = light.canvas.height = floatLayer.canvas.height = height
      swimmers.canvas.height = height * detail
      swimmers.scale(detail, detail)
      // Only the composite has half-cell detail. Masks and motion stay in pond units.
      canvas.width = width * detail
      canvas.height = height * detail
      context.scale(detail, detail)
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
      if (!keepSchool || motion.matches) syncVisibility()
    })
    observer.observe(canvas)
    water.addEventListener('click', dropFood)
    motion.addEventListener('change', syncVisibility)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      cancelAnimationFrame(frame)
      water.removeEventListener('click', dropFood)
      motion.removeEventListener('change', syncVisibility)
      document.removeEventListener('visibilitychange', syncVisibility)
      observer.disconnect()
    }
  }, [])

  return (
    <button ref={button} type="button" className={styles.water} aria-label="Feed the koi">
      <canvas ref={ref} aria-hidden="true" />
    </button>
  )
}
