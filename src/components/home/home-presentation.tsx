'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useHomeLayout } from '@/lib/local-preference'
import { site } from '@/content/site'
import { LotusPond } from '@/components/home/lotus-pond'

const WHEEL_DISTANCE = 180
const TOUCH_DISTANCE = 72

export function HomePresentation({ children }: { children: ReactNode }) {
  const [layout] = useHomeLayout()
  const pond = useRef<HTMLElement>(null)

  useEffect(() => {
    let progress = 0
    let lastTouchY: number | null = null
    let resetTimer: ReturnType<typeof setTimeout> | undefined

    const isAtBottom = () =>
      !document.querySelector('dialog[open]') &&
      document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) <= 3

    const apply = (next: number) => {
      clearTimeout(resetTimer)
      progress = Math.min(1, next)
      if (pond.current) pond.current.dataset.revealed = String(progress === 1)
    }

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      if (event.deltaY < 0) {
        if (progress > 0) apply(0)
        return
      }
      if (event.deltaY > 0 && isAtBottom()) {
        apply(progress + event.deltaY * unit / WHEEL_DISTANCE)
        if (progress < 1) resetTimer = setTimeout(() => apply(0), 400)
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
        if (progress > 0) apply(0)
        return
      }
      if (dy > 0 && isAtBottom()) {
        apply(progress + dy / TOUCH_DISTANCE)
      }
    }

    const onTouchEnd = () => {
      lastTouchY = null
      if (progress > 0 && progress < 1) apply(0)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
        return
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'Home') {
        if (progress > 0) apply(0)
        return
      }
      if ((event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === 'End' || event.key === ' ') && isAtBottom()) {
        apply(1)
      }
    }

    const onScroll = () => {
      if (progress > 0 && document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) > 6) {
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
      clearTimeout(resetTimer)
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
        <p>
          <span>© 2026 {site.name}. <br className="md:hidden" />All rights reserved. Not for reuse or copying.</span>
        </p>
        <LotusPond />
      </footer>
    </>
  )
}
