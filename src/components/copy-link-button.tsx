'use client'

import { useEffect, useState } from 'react'

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  async function copyPageUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      // Clipboard access can be blocked; leave the label unchanged.
    }
  }

  return (
    <button
      onClick={copyPageUrl}
      className="absolute right-0 top-0 flex min-w-[5.5rem] items-center justify-end gap-1 text-center text-sm text-muted transition-colors duration-150 hover:text-fg after:absolute after:-inset-3 after:content-['']"
      type="button"
      aria-live="polite"
    >
      <span className="tabular-nums">{copied ? 'Copied' : 'Copy'}</span>
      <span>URL</span>
    </button>
  )
}
