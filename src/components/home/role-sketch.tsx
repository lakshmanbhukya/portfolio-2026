import { SketchButton } from '@/components/home/sketch'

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

function RoleLettering({ word, first }: { word: string, first: boolean }) {
  if (first && word === 'Full-Stack') {
    return (
      <svg className="role-lettering" viewBox="0 0 96 29" fill="none" aria-hidden="true">
        <path
          className="handwriting"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength="1"
          d="M2 8Q8 6 14 7M6 8L3 22M2 14L11 13
             M14 13Q9 28 19 14Q16 26 22 19
             M22 19Q30 2 26 6Q18 28 28 18M28 18Q36 1 32 6Q24 28 34 18
             M36 15L42 14M57 9C60 3 40 10 50 14S50 25 44 20
             M64 7Q55 28 65 18M58 13L68 12
             M75 14C71 9 62 24 69 21L75 14Q71 25 78 18
             M84 14C84 8 72 26 84 20M90 6L86 22M94 13L87 17L94 22"
        />
        {[[2, 8, .35], [42, 14, .7], [64, 7, .85], [94, 22, 1]].map(([cx, cy, delay]) => (
          <circle key={cx} cx={cx} cy={cy} r="1.6" fill="currentColor" style={{ animationDelay: delay + 's' }} />
        ))}
      </svg>
    )
  }

  return (
    <svg className="role-lettering" aria-hidden="true">
      {!first && <path className="guidelines" d="M110 21.1H0M110 11.3H0M110 8H0" pathLength="1" stroke="currentColor" strokeWidth=".4" opacity=".45" />}
      <text className="letter-outline" y="21.1" fill="none" stroke="currentColor" strokeWidth=".5">{word}</text>
      <text className="letter-fill" y="21.1" fill="currentColor">{word}</text>
    </svg>
  )
}

export function RoleSketch({ role }: { role: string }) {
  const [first, ...rest] = role.split(' ')

  return (
    <div className="role-sketch">
      {[first, rest.join(' ')].filter(Boolean).map((word, index) => (
        <SketchButton
          key={word}
          label={word}
          className={index === 0 ? 'full-stack' : 'technical'}
          lettering={<RoleLettering word={word} first={index === 0} />}
        >
          {index === 0 ? <AppStack /> : <Draft />}
        </SketchButton>
      ))}
    </div>
  )
}
