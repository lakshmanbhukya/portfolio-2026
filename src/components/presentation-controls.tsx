'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { GithubIcon, VolumeHighIcon, VolumeMute01Icon, RoboticIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { transition } from '@/lib/motion'
import { useHomeLayout } from '@/lib/local-preference'
import { ControlIcon } from '@/components/control-icon'
import { ThemeToggle } from '@/components/theme-toggle'

export function PresentationControls({ home, reader }: { home: boolean; reader: ReactNode }) {
  const [layout, saveLayout] = useHomeLayout()
  const split = layout === 'split'
  const toggleLayout = useCallback(() => {
    transition('layout', () => saveLayout(split ? 'stacked' : 'split'))
  }, [saveLayout, split])

  const [sound, setSound] = useState(false)
  const audio = useRef<AudioContext | null>(null)

  useEffect(() => {
    if (!sound) return
    const context = audio.current
    if (!context) return
    function play() {
      if (!context) return
      const tone = context.createOscillator()
      const volume = context.createGain()
      const now = context.currentTime
      tone.frequency.setValueAtTime(740, now)
      tone.frequency.exponentialRampToValueAtTime(410, now + 0.07)
      volume.gain.setValueAtTime(0.045, now)
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)
      tone.connect(volume).connect(context.destination)
      tone.start()
      tone.stop(now + 0.13)
    }
    function click(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a,button')) play()
    }
    play()
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [sound])

  useEffect(() => () => { void audio.current?.close() }, [])

  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const [readerOpen, setReaderOpen] = useState(false)

  const openReader = useCallback(() => {
    dialog.current?.showModal()
    setReaderOpen(true)
    back.current?.focus()
  }, [])

  const closeReader = useCallback(() => {
    dialog.current?.close()
    setReaderOpen(false)
  }, [])

  const toggleSound = useCallback(() => {
    audio.current ??= new AudioContext()
    void audio.current.resume()
    setSound((prev) => !prev)
  }, [])

  useEffect(() => {
    if (!home) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.altKey || event.metaKey) return
      if (event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable]')) return

      const key = event.key.toLowerCase()
      const openDialog = document.querySelector('dialog[open]')

      if (key === 'r') {
        if (openDialog && openDialog !== dialog.current) return
        event.preventDefault()
        if (dialog.current?.open) closeReader()
        else openReader()
        return
      }

      if (openDialog) return

      if (key === 'l' && window.matchMedia('(min-width: 64rem)').matches) {
        event.preventDefault()
        toggleLayout()
      } else if (key === 'm') {
        event.preventDefault()
        toggleSound()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeReader, home, openReader, toggleLayout, toggleSound])

  return (
    <div role="group" aria-label="Portfolio presentation" className="presentation-controls">
      {home && (
        <>
          <a className="icon-control" href="https://github.com/Nexvyn/atelier" aria-label="Portfolio template on GitHub" data-tooltip="Portfolio template" target="_blank" rel="noreferrer">
            <HugeiconsIcon icon={GithubIcon} size={20} />
          </a>
          <button ref={trigger} type="button" aria-keyshortcuts="r" className="icon-control" aria-label="Text view" aria-haspopup="dialog" aria-expanded={readerOpen} data-tooltip="Text view (R)" onClick={() => (readerOpen ? closeReader() : openReader())}>
            <HugeiconsIcon icon={RoboticIcon} size={20} />
          </button>
          <button type="button" aria-keyshortcuts="l" className="icon-control desktop-layout-control" aria-label="Split layout" aria-pressed={split} data-tooltip="Split layout (L)" onClick={toggleLayout}>
            <ControlIcon name="split" size={20} />
          </button>
          <button type="button" aria-keyshortcuts="m" className="icon-control" aria-label={sound ? 'Mute sound' : 'Enable sound'} aria-pressed={sound} data-tooltip={sound ? 'Mute sound (M)' : 'Enable sound (M)'} onClick={toggleSound}>
            <HugeiconsIcon icon={sound ? VolumeHighIcon : VolumeMute01Icon} size={20} />
          </button>
        </>
      )}
      <ThemeToggle />
      {home && (
        <dialog
          ref={dialog}
          className="reader-dialog"
          aria-labelledby="overlay-reader-title"
          onClose={() => {
            setReaderOpen(false)
            trigger.current?.focus({ preventScroll: true })
          }}
        >
          <div className="reader-bar">
            <button ref={back} type="button" className="reader-back" onClick={closeReader}>← Back</button>
            <div className="flex items-center gap-4">
              <a href="/llms.txt" className="reader-back" target="_blank" rel="noreferrer">llms.txt</a>
              <Link href="/text" className="reader-back" onClick={closeReader}>Open standalone</Link>
            </div>
          </div>
          {reader}
        </dialog>
      )}
    </div>
  )
}


