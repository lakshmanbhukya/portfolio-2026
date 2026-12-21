'use client'

import { useSyncExternalStore } from 'react'

const preferenceChange = 'portfolio-preference-change'

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(preferenceChange, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(preferenceChange, callback)
  }
}

const sessionPreferences = new Map<string, string>()

export function useLocalPreference<T extends string>(key: string, fallback: T, alternate: T) {
  return useSyncExternalStore(
    subscribe,
    () => {
      let current = sessionPreferences.get(key)
      try {
        current = localStorage.getItem(key) ?? undefined
      } catch {
        // Use the in-memory preference when storage is disabled.
      }
      return current === alternate ? alternate : fallback
    },
    () => fallback,
  )
}

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    sessionPreferences.set(key, value)
  }
  window.dispatchEvent(new Event(preferenceChange))
}

type HomeLayout = 'stacked' | 'split'
const layoutKey = 'portfolio-home-layout'

function saveHomeLayout(value: HomeLayout) {
  savePreference(layoutKey, value)
}

export function useHomeLayout() {
  return [useLocalPreference<HomeLayout>(layoutKey, 'stacked', 'split'), saveHomeLayout] as const
}
