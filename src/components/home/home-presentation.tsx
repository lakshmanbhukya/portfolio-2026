'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useHomeLayout } from '@/lib/local-preference'
import { site } from '@/content/site'
import { LotusPond } from '@/components/home/lotus-pond'

const MAX_REVEAL = 36
const WHEEL_DISTANCE = 380
const TOUCH_DISTANCE = 160
const HOLD_MS = 1800

export function HomePresentation({ children }: { children: ReactNode }) {
  const [layout] = useHomeLayout()
  const pond = useRef<HTMLElement>(null)

  useEffect(() => {
    let progress = 0
    let lastTouchY: number | null = null
    let hideTimer: ReturnType<typeof setTimeout> | undefined

    const isAtBottom = () =>
      !document.querySelector('dialog[open]') &&
      document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) <= 3

    const apply = (next: number, isDragging = false) => {
      progress = Math.min(1, next)
      const el = pond.current
      if (!el) return
      const open = progress === 1
      // Ease into and out of the lift without a jump at the threshold.
      const reveal = MAX_REVEAL * progress * progress * (3 - 2 * progress)
      el.style.setProperty('--pond-reveal', `${reveal}px`)
      el.dataset.revealed = String(open)
      el.dataset.dragging = String(isDragging && !open)
    }

    const scheduleReset = () => {
      clearTimeout(hideTimer)
      hideTimer = setTimeout(() => apply(0), progress === 1 ? HOLD_MS : 400)
    }

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      if (event.deltaY < 0) {
        clearTimeout(hideTimer)
        if (progress > 0) apply(0)
        return
      }
      if (event.deltaY > 0 && isAtBottom()) {
        apply(progress + Math.min(0.3, event.deltaY * unit / WHEEL_DISTANCE))
        scheduleReset()
      }
    }

    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches[0]?.clientY ?? null
    }

    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY
      if (y === undefined || lastTouchY === null) return
      const dy = lastTouchY - y
      lastTouchY = y
      if (dy < -4) {
        clearTimeout(hideTimer)
        if (progress > 0) apply(0)
        return
      }
      if (dy > 0 && isAtBottom()) {
        clearTimeout(hideTimer)
        apply(progress + dy / TOUCH_DISTANCE, true)
      }
    }

    const onTouchEnd = () => {
      lastTouchY = null
      if (progress === 1) scheduleReset()
      else if (progress > 0) apply(0)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
        return
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'Home') {
        clearTimeout(hideTimer)
        if (progress > 0) apply(0)
        return
      }
      if ((event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === 'End' || event.key === ' ') && isAtBottom()) {
        apply(1)
        scheduleReset()
      }
    }

    const onScroll = () => {
      if (progress > 0 && document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) > 6) {
        clearTimeout(hideTimer)
        apply(0)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(hideTimer)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <main data-layout={layout} id="main" tabIndex={-1} className="home-layout outline-none">
        {children}
      </main>
      <footer className="pond" ref={pond}>
        <p>© 2026 {site.name}. All rights reserved.</p>
        <LotusPond />
      </footer>
    </>
  )
}
