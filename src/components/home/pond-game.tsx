'use client'

import { useRef, useState } from 'react'

const spots = [[10, 58], [66, 29], [43, 70], [78, 56], [24, 34]]

export function PondGame() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [score, setScore] = useState(0)
  const spot = spots[score]
  return (
    <>
      <button className="game-note" onClick={() => {
        setScore(0)
        dialog.current?.showModal()
      }}>
        <svg viewBox="0 0 30 16" width="28" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M28 11Q17 14 4 6M10 1 3 6l6 4" />
        </svg>
        psst, it’s a game <span className="sprite sheep" />
      </button>
      <dialog className="pond-game" ref={dialog} aria-label="Find the sheep">
        <button aria-label="Close game" className="absolute right-4 top-3" onClick={() => dialog.current?.close()}>×</button>
        <p aria-live="polite">{spot ? `Catch the sheep!  ${score} / ${spots.length}` : 'You found the whole flock!'}</p>
        {spot ? (
          <button className="sprite sheep" aria-label="Catch sheep" style={{ left: spot[0] + '%', top: spot[1] + '%' }} onClick={() => setScore(score + 1)} />
        ) : <button className="portfolio-action" onClick={() => setScore(0)}>Play again</button>}
      </dialog>
    </>
  )
}
