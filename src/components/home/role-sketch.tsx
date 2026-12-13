'use client'

import { useState } from 'react'

function AppStack() {
  return (
    <svg className="app-stack" viewBox="0 0 108 110" aria-hidden="true">
      {[
        ['DB', '#365787', '#1c355f'],
        ['API', '#277b73', '#17554f'],
        ['UI', '#c96232', '#913e24'],
      ].map(([label, face, edge], index) => (
        <g key={label} transform={`translate(49 ${81 - index * 27})`}>
          <g className="tier">
            <g transform="rotate(-17) skewX(26)">
              <rect x="-33" y="-12" width="66" height="33" rx="7" fill={edge} />
              <rect x="-33" y="-17" width="66" height="33" rx="7" fill={face} stroke="#ffffff60" />
              <text textAnchor="middle" y="6" fill="white" fontSize="19" fontWeight="650">{label}</text>
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}

function Draft() {
  return (
    <svg className="draft" viewBox="0 0 106 76" fill="none" aria-hidden="true">
      <path d="M0 32H30M0 45H30" stroke="currentColor" opacity=".4" />
      <g className="paper">
        <rect x="22" y="6" width="70" height="64" rx="4" fill="#305aa0" stroke="#193f7c" />
        <path d="M26 66H88V10H26Z" stroke="#accff8" strokeWidth=".7" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} transform={`translate(${i * 8} 0)`} d={`M32 10V66M${26 - i * 8} ${14 + i * 8}h62`} stroke="#a4ccff" opacity=".36" strokeWidth=".6" />
        ))}
        <g className="code-line" stroke="#fffbe7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M45 28L34 38L45 48" />
          <path pathLength="1" d="M62 22L52 54" />
          <path pathLength="1" d="M69 28L80 38L69 48" />
        </g>
        <g className="pencil">
          <path d="M0 0L-3-9H3Z" fill="#ffe3b0" />
          <path d="M0 0L-1-3H1Z" fill="#172844" />
          <path d="M-3-9V-33H3V-9Z" fill="#ffc150" />
          <path d="M1-9V-33H3V-9Z" fill="#dd842a" />
          <rect x="-3" y="-39" width="6" height="6" rx="1" fill="#ff8483" />
          <path d="M-3-33H3" stroke="#d9e4eb" strokeWidth="3" />
        </g>
      </g>
    </svg>
  )
}

export function RoleSketch({ role }: { role: string }) {
  const [active, setActive] = useState<number | null>(null)
  const [first, ...rest] = role.split(' ')

  return (
    <div className="role-sketch">
      {[first, rest.join(' ')].filter(Boolean).map((word, index) => (
        <button
          key={index}
          type="button"
          className={index === 0 ? 'full-stack' : 'technical'}
          aria-pressed={active === index}
          onPointerEnter={event => {
            if (event.pointerType !== 'touch') setActive(index)
          }}
          onPointerLeave={event => {
            if (event.pointerType !== 'touch') setActive(null)
          }}
          onFocus={event => {
            if (event.currentTarget.matches(':focus-visible')) setActive(index)
          }}
          onBlur={() => setActive(null)}
          onKeyDown={event => {
            if (event.key === 'Escape') setActive(null)
          }}
          onClick={() => setActive(active === index ? null : index)}
        >
          <span data-label={word}>{word}</span>
          {index === 0 ? <AppStack /> : <Draft />}
        </button>
      ))}
    </div>
  )
}
