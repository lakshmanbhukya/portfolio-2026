import { useEffect, useRef } from 'react'

// Draw each letter in pen order, including the dot and crossbar.
const strokes = [
  'M1 10Q2 9 2.3 12L2.6 26 M2.4 13C5 6 11 10 9 15Q6.5 20 2.5 16',
  'M12 10Q13 12 12.8 18 M13 13Q15 8 18.5 10',
  'M25 9.5C19 8 19 18 24.5 18C30 18 30 10 25 9.5',
  'M31 10Q34 8 34 12L34 22Q34 29 30 26 M33.5 5.7l.2 .5',
  'M37 14Q46 14 44 11C41 6 34 13 38 17Q41 20 45 16',
  'M55 11C52 6 46 11 48 16Q50 20 55 17',
  'M59 4Q58 12 60 16Q61 19 63 17 M57 10L63 9.5',
  'M71 11C68 7 62 12 68 13.5C74 15 71 20 65 17',
]

function draw(title: HTMLSpanElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (title.getAnimations({ subtree: true }).length) return

  title.querySelector('svg')?.animate([
    { transform: 'none' },
    { transform: 'translateY(-3px) rotate(-18deg)' },
    { transform: 'rotate(8deg)' },
    { transform: 'none' },
  ], { duration: 540, easing: 'ease-in-out' })

  title.querySelectorAll('path').forEach((path, index) => {
    path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: index === 0 ? 340 : 150,
      delay: index === 0 ? 0 : 240 + (index - 1) * 120,
      fill: 'backwards',
    })
  })
}

export function ProjectsTitle() {
  const title = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = title.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      draw(element)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={title} className="projects-title" onMouseEnter={event => draw(event.currentTarget)}>
      <span className="sr-only">Projects</span>
      <svg aria-hidden="true" width="18" height="28" viewBox="0 0 18 28" strokeWidth="1.6">
        <path pathLength="1" d="M1 2L14 1L16.5 16.5L2 18Z M4 5.5L11.5 4.6 M4.5 9L12 8 M5 12.5L10.5 12" />
      </svg>
      <svg aria-hidden="true" width="73" height="28" viewBox="0 0 73 28" strokeWidth="1.65">
        {strokes.map(d => <path key={d} pathLength="1" d={d} />)}
      </svg>
    </span>
  )
}
