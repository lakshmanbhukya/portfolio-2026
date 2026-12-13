'use client'

import { useEffect, useRef } from 'react'
import { createPond } from '@/lib/pond'

export function LotusPond() {
  const bank = useRef<HTMLCanvasElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const base = bank.current?.getContext('2d', { alpha: false })
    const layer = surface.current?.getContext('2d')
    if (!base || !layer) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let resizeFrame = 0
    let elapsed = 0
    let last = 0
    let draw: ReturnType<typeof createPond> | undefined

    function tick(now: number) {
      if (now - last >= 1000 / 32) {
        elapsed += Math.min(now - last, 80) / 1000
        last = now
        draw?.(elapsed)
      }
      frame = requestAnimationFrame(tick)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden || !base || !layer) return
      const { clientWidth: width, clientHeight: height } = base.canvas
      if (!width || !height) return
      const ratio = Math.min(window.devicePixelRatio, 2)
      if (!draw || base.canvas.width !== Math.round(width * ratio) ||
        base.canvas.height !== Math.round(height * ratio)) {
        draw = createPond(base, layer, width, height, ratio)
      }
      draw(elapsed)
      last = performance.now()
      if (!motion.matches) frame = requestAnimationFrame(tick)
    }

    function scheduleRefresh() {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(refresh)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    }, { rootMargin: '100px' })
    const resize = new ResizeObserver(scheduleRefresh)
    observer.observe(base.canvas)
    resize.observe(base.canvas)
    motion.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      resize.disconnect()
      observer.disconnect()
      motion.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return (
    <div className="water" aria-hidden="true">
      <canvas ref={bank} />
      <canvas ref={surface} />
      <span className="fireflies" />
    </div>
  )
}
