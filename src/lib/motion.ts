import { flushSync } from 'react-dom'

let running: ViewTransition | undefined

// Keep named snapshots exclusive to layout changes so the theme wipe stays seamless.
export function transition(kind: 'theme' | 'layout', update: () => void, origin?: { x: number, y: number }) {
  const root = document.documentElement
  if (running) {
    running.skipTransition()
    running = undefined
    delete root.dataset.transition
    root.style.removeProperty('--theme-origin-x')
    root.style.removeProperty('--theme-origin-y')
    root.style.removeProperty('--theme-radius')
    update()
    return
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }

  root.dataset.transition = kind
  if (origin) {
    const radius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    )
    root.style.setProperty('--theme-origin-x', `${origin.x}px`)
    root.style.setProperty('--theme-origin-y', `${origin.y}px`)
    root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`)
  }
  const current = document.startViewTransition(() => {
    if (running === current) flushSync(update)
  })
  running = current
  void current.finished.finally(() => {
    if (running === current) {
      delete root.dataset.transition
      root.style.removeProperty('--theme-origin-x')
      root.style.removeProperty('--theme-origin-y')
      root.style.removeProperty('--theme-radius')
      running = undefined
    }
  })
}
