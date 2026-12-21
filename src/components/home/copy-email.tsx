'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@/content/site'

export function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(site.email)
      setStatus('copied')
      timer.current = window.setTimeout(() => setStatus('idle'), 2000)
    } catch {
      setStatus('manual')
    }
  }

  return (
    <span aria-live="polite">
      {status === 'manual' ? (
        <a className="select-all break-all" href={'mailto:' + site.email}>{site.email}</a>
      ) : (
        <button className="copy-email" type="button" aria-label={`Copy email address ${site.email}`} title="Copy email" onClick={copy}>
          {site.email}
          {status === 'copied' && <span role="status" className="email-feedback">Copied ✓</span>}
        </button>
      )}
    </span>
  )
}
