'use client'

import { useEffect, useRef, useState } from 'react'
import { PondView } from '@/app/pond/pond-view'
import styles from '@/app/pond/pond.module.css'

export function PondGame() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  // Let the native dialog focus the water once its controls have mounted.
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])

  return (
    <>
      <a
        id="pond"
        href="/pond"
        aria-haspopup="dialog"
        className="game-note scroll-mt-24"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          setOpen(true)
        }}
      >
        <svg viewBox="0 0 30 16" width="28" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M28 11Q17 14 4 6M10 1 3 6l6 4" />
        </svg>
        Feed the koi
      </a>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Koi pond"
        onClose={() => setOpen(false)}
      >
        {open && <PondView onClose={() => dialog.current?.close()} />}
      </dialog>
    </>
  )
}
