'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { transition } from '@/lib/motion'
import { applyTheme, readTheme, THEME_COLORS, THEME_STORAGE_KEY, type Theme } from '@/lib/theme-script'

const nextTheme: Record<Theme, Theme> = { light: 'blueprint', blueprint: 'dark', dark: 'light' }
const labels: Record<Theme, string> = { light: 'Light', blueprint: 'Blueprint', dark: 'Dark' }

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light' as Theme)

  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      const key = event.key.toLowerCase()
      if ((key !== 't' && key !== 'd') || event.ctrlKey || event.altKey || event.metaKey || document.querySelector('dialog[open]')) return
      if (event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable]')) return
      button.current?.click()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  const next = nextTheme[theme]
  const label = `${labels[theme]} theme. Switch to ${labels[next]}`

  function chooseTheme() {
    const rect = button.current?.getBoundingClientRect()
    const origin = rect && { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    transition('theme', () => applyTheme(next, THEME_COLORS, true), origin)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // The page still gets the selected theme when storage is disabled.
    }
  }

  return (
    <button ref={button} aria-keyshortcuts="t d" type="button" className="icon-control" aria-label={label} data-tooltip={label + ' (T)'} onClick={chooseTheme}>
      <span className="theme-dot" />
    </button>
  )
}


