'use client'

import { useEffect, useRef } from 'react'

const numberFormat = new Intl.NumberFormat('en-US')

export function RepositoryStars({ count }: { count?: number }) {
  const number = useRef<HTMLSpanElement>(null)
  const played = useRef(false)

  useEffect(() => {
    const element = number.current
    if (!element || !count || played.current) return
    const finalCount = count

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    let frame = 0
    const showFinalCount = () => {
      cancelAnimationFrame(frame)
      element.textContent = numberFormat.format(count)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      played.current = true
      if (motion.matches) return

      const start = performance.now()
      function update(now: number) {
        const progress = Math.min((now - start) / 360, 1)
        element!.textContent = numberFormat.format(Math.round(finalCount * (1 - (1 - progress) ** 2)))
        if (progress < 1) frame = requestAnimationFrame(update)
      }
      frame = requestAnimationFrame(update)
    })
    observer.observe(element)
    motion.addEventListener('change', showFinalCount)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', showFinalCount)
      showFinalCount()
    }
  }, [count])

  return (
    <span className="repository-stars inline-flex items-center gap-1 tabular-nums" aria-hidden={count === undefined} data-loading={count === undefined}>
      {count !== undefined && <span className="sr-only">{numberFormat.format(count)} repository stars</span>}
      <svg className="repository-star" width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
        <path d="m10 1.6 2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.7-5.2 2.7 1-5.9-4.3-4.1 5.9-.9Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span ref={number} aria-hidden="true">{count === undefined ? '\u00A0' : numberFormat.format(count)}</span>
    </span>
  )
}
