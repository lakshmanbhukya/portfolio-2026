'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

type InlineRevealProps = {
  label: string
  href?: string
  icon?: ReactNode
  children: ReactNode
  variant?: 'diagram' | 'art' | 'monogram' | 'portrait'
  suffix?: string
  onReveal?: () => void
}

export function InlineReveal({ label, href, icon, children, variant, suffix, onReveal }: InlineRevealProps) {
  const id = useId()
  const region = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement | HTMLAnchorElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const keyboardFocus = useRef(false)
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)

  function reveal() {
    setOpen(true)
    onReveal?.()
  }

  useEffect(() => {
    if (!open) return

    function dismiss() {
      setOpen(false)
      setPinned(false)
    }

    function position() {
      if (!panel.current || !trigger.current) return
      const bounds = trigger.current.getBoundingClientRect()
      if (variant === 'portrait') {
        panel.current.dataset.side = bounds.left >= 130 ? 'left'
          : document.documentElement.clientWidth - bounds.right >= 114 ? 'right'
          : bounds.top >= 88 ? 'top' : 'bottom'
        return
      }
      const width = panel.current.offsetWidth
      const height = (panel.current.firstElementChild?.scrollHeight ?? 0) + 8
      const right = document.documentElement.clientWidth - 12 - width
      const shift = Math.max(12, Math.min(bounds.left, right)) - bounds.left
      panel.current.style.setProperty('--reveal-shift', `${shift}px`)
      panel.current.dataset.above = String(bounds.bottom + height > window.innerHeight && bounds.top > window.innerHeight - bounds.bottom)
      const available = panel.current.dataset.above === 'true' ? bounds.top : window.innerHeight - bounds.bottom
      panel.current.style.setProperty('--reveal-height', `${Math.max(96, available - 12)}px`)
    }

    function handlePointerDown(event: PointerEvent) {
      if (!region.current?.contains(event.target as Node)) dismiss()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      if (region.current?.contains(document.activeElement)) trigger.current?.focus()
      dismiss()
    }

    const resize = new ResizeObserver(position)
    if (panel.current) resize.observe(panel.current)
    position()
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position)
    return () => {
      resize.disconnect()
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position)
    }
  }, [open, variant])

  return (
    <div
      className="inline-reveal"
      data-variant={variant}
      data-open={open}
      ref={region}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
        hovered.current = true
        if (!open) reveal()
      }}
      onPointerLeave={() => {
        hovered.current = false
        if (!pinned && !keyboardFocus.current && !panel.current?.contains(document.activeElement)) setOpen(false)
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        keyboardFocus.current = false
        if (!hovered.current && !pinned) setOpen(false)
      }}
    >
      {href ? (
        <a
          className="inline-trigger"
          href={href}
          ref={node => { trigger.current = node }}
          target="_blank"
          rel="noopener noreferrer"
          onFocus={event => {
            keyboardFocus.current = event.currentTarget.matches(':focus-visible')
            if (keyboardFocus.current && !open) reveal()
          }}
        >
          {label}
          <span className="profile-icon" aria-hidden="true">{icon}</span>
        </a>
      ) : (
        <button
          ref={node => { trigger.current = node }}
          className={variant === 'monogram' ? 'monogram-trigger' : 'inline-trigger'}
          type="button"
          aria-label={variant === 'monogram' ? 'LB circuit monogram' : undefined}
          data-word={label}
          aria-expanded={open}
          aria-controls={id}
          onFocus={event => {
            keyboardFocus.current = event.currentTarget.matches(':focus-visible')
            if (keyboardFocus.current && !open) reveal()
          }}
          onClick={() => {
            setPinned(!pinned)
            if (pinned) setOpen(false)
            else if (!open) reveal()
          }}
        >
          {label}
        </button>
      )}
      {suffix}
      <div className="inline-panel" id={id} ref={panel} hidden={!open && variant !== 'portrait'} aria-hidden={!open}>
        {(open || variant === 'portrait') && children}
      </div>
    </div>
  )
}

