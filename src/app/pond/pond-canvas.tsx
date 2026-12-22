'use client'

import { useEffect, useRef } from 'react'
import { createKoi, drawKoi, feed, swim } from './koi'
import { paintPond } from './paint-pond'
import styles from './pond.module.css'

type Ripple = { x: number, y: number, age: number }

function drawRipple(ctx: CanvasRenderingContext2D, { x, y, age }: Ripple) {
  ctx.fillStyle = '#edfff2'
  for (const radius of [3 + age * 18, age * 18 - 3]) {
    if (radius <= 0) continue
    ctx.globalAlpha = 0.85 * (1 - age / 1.5)
    for (let a = 0; a < Math.PI * 2; a += 0.7 / radius) {
      ctx.fillRect(Math.round(x + Math.cos(a) * radius), Math.round(y + Math.sin(a) * radius), 1, 1)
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
    if (!context || !background) return

    let school: ReturnType<typeof createKoi> = []
    let ripples: Ripple[] = []
    let frame = 0
    let previous = 0

    const animate = (time: number) => {
      const seconds = previous ? Math.min((time - previous) / 1000, 0.05) : 0
      previous = time
      context.drawImage(scenery, 0, 0)
      for (const fish of school) {
        if (!motion.matches || fish.food.length) swim(fish, school, canvas.width, canvas.height, seconds)
        drawKoi(context, fish)
      }
      for (const fish of school) {
        for (const pellet of fish.food) {
          const x = Math.round(pellet.x)
          const y = Math.round(pellet.y)
          context.fillStyle = '#66371b'
          context.fillRect(x - 1, y - 1, 3, 3)
          context.fillStyle = '#ffda79'
          context.fillRect(x - 1, y - 1, 2, 2)
        }
      }
      for (const ripple of ripples) {
        ripple.age += seconds
        if (ripple.age < 1.5) drawRipple(context, ripple)
      }
      while (ripples.length && ripples[0].age >= 1.5) ripples.shift()
      if (!motion.matches || school.some(fish => fish.food.length)) {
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
      const x = canvas.width * (event.detail ? (event.clientX - rect.left) / rect.width : 0.5)
      const y = canvas.height * (event.detail ? (event.clientY - rect.top) / rect.height : 0.5)
      feed(school, x, y, canvas.width, canvas.height)
      if (motion.matches) syncVisibility()
      else ripples.push({ x, y, age: 0 })
    }

    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (!contentRect.width || !contentRect.height) return
      // Match the viewport with square pixels and enough room for the koi to turn.
      const ratio = contentRect.width / contentRect.height
      const height = Math.max(161, Math.round((ratio < 1 ? 138 : 240) / ratio))
      const width = Math.round(height * ratio)
      if (school.length && canvas.width === width && canvas.height === height) return
      // Mobile browser bars can resize the water mid-feed. Only restart
      // the school when switching between portrait and landscape artwork.
      const keepSchool = school.length && (height > width) === (canvas.height > canvas.width)
      const next = keepSchool ? school : createKoi(width, height)
      const scaleX = width / canvas.width
      const scaleY = height / canvas.height
      const resizePoint = (point: { x: number, y: number }) => {
        point.x *= scaleX
        point.y *= scaleY
      }
      school.forEach((fish, i) => {
        if (keepSchool) {
          fish.spine.forEach(resizePoint)
          if (fish.target && !fish.food.length) resizePoint(fish.target)
        }
        next[i].food = fish.food.map(({ x, y }) => ({
          x: Math.max(13, Math.min(width - 13, x * scaleX)),
          y: Math.max(13, Math.min(height - 13, y * scaleY)),
        }))
      })
      ripples.forEach(resizePoint)
      canvas.width = scenery.width = width
      canvas.height = scenery.height = height
      paintPond(background)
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
