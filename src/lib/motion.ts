import { flushSync } from 'react-dom'

let running: ViewTransition | undefined

// Keep named snapshots exclusive to layout changes so the theme wipe stays seamless.
export function transition(kind: 'theme' | 'layout', update: () => void) {
  if (running) {
    running.skipTransition()
    running = undefined
    delete document.documentElement.dataset.transition
    update()
    return
  }
  const root = document.documentElement
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }

  root.dataset.transition = kind
  const current = document.startViewTransition(() => {
    if (running === current) flushSync(update)
  })
  running = current
  void current.finished.finally(() => {
    if (running === current) {
      delete root.dataset.transition
      running = undefined
    }
  })
}
