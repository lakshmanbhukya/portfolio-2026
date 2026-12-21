'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function SketchButton({ label, className, lettering, children }: {
  label: string
  className: string
  lettering?: ReactNode
  children: ReactNode
}) {
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const canHover = () => window.matchMedia('(min-width: 1024px) and (hover: hover)').matches

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (!trigger.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return (
    <button
      ref={trigger}
      type="button"
      className={className}
      aria-expanded={open}
      onMouseEnter={() => { if (canHover()) setOpen(true) }}
      onMouseLeave={() => { if (canHover()) setOpen(false) }}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setOpen(true) }}
      onBlur={() => setOpen(false)}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}
      onClick={() => setOpen(canHover() || !open)}
    >
      {label}
      {lettering}
      <span className="sketch-art" aria-hidden="true">{children}</span>
    </button>
  )
}

export function Sketch({ label }: { label: string }) {
  return (
    <div>
      <SketchButton label={label} className="name-portrait">
        <svg width="0" height="0" className="absolute">
          <filter id="portrait-ink" colorInterpolationFilters="sRGB">
            {/* Fade the white paper into the page while keeping the portrait's midtones. */}
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -3 -1 4.85 0" />
          </filter>
        </svg>
        <Image src="/portrait.png" alt="" width={160} height={160} loading="eager" />
      </SketchButton>
    </div>
  )
}
