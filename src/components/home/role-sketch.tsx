import Image from 'next/image'
import { SketchButton } from '@/components/home/sketch'

function GlassStack() {
  return (
    <svg className="glass-stack" viewBox="0 0 120 122" aria-hidden="true">
      <defs>
        <linearGradient id="glass-face" x2=".35" y2="1">
          <stop stopColor="white" stopOpacity=".88" />
          <stop offset=".34" stopColor="white" stopOpacity=".15" />
          <stop offset=".66" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity=".54" />
        </linearGradient>
        <linearGradient id="glass-edge">
          <stop stopColor="white" stopOpacity=".8" />
          <stop offset=".08" stopColor="white" stopOpacity="0" />
          <stop offset=".36" stopColor="white" stopOpacity=".12" />
          <stop offset=".42" stopColor="white" stopOpacity=".97" />
          <stop offset=".5" stopColor="white" stopOpacity="0" />
          <stop offset=".94" stopColor="white" stopOpacity=".27" />
          <stop offset="1" stopColor="white" stopOpacity=".85" />
        </linearGradient>
        <path id="glass-surface" d="M15 19L65 2Q70 0 76 2L105 14Q114 18 104 22L56 39Q50 41 44 39L15 27Q5 23 15 19Z" />
        <path id="glass-rim" d="M10 23V30Q10 33 15 35L44 47Q50 49 56 47L104 30Q110 28 110 25V18Z" />
      </defs>
      <path className="stack-trace" d="M67 111H90L105 96H134" stroke="currentColor" strokeWidth="1.6" fill="none" pathLength="1" />
      {[
        ['DB', '#2967f5', '#1231af'],
        ['API', '#00b6be', '#00758e'],
        ['UI', '#ff5c48', '#d33222'],
      ].map(([label, face, edge], index) => (
        <g key={label} transform={`translate(0 ${73 - index * 36})`}>
          <g className="tier">
            <use href="#glass-rim" fill={edge} stroke={edge} />
            <use href="#glass-rim" fill="url(#glass-edge)" />
            <use href="#glass-surface" fill={face} fillOpacity=".94" stroke={edge} strokeWidth="2" />
            <use href="#glass-surface" fill="url(#glass-face)" stroke="white" strokeWidth=".85" />
            <path d="M16 22L58 8L30 29ZM86 10L99 15L70 30Z" fill="white" opacity=".26" />
            <path d="M18 31L42 41M60 38L101 24" fill="none" stroke="white" opacity=".72" />
            <g transform="translate(60 21) rotate(-18) skewX(-12)">
              <text className="tier-label" textAnchor="middle" y="6" fill="white" stroke={edge} strokeWidth=".5" paintOrder="stroke" fontSize="18" fontWeight="750">{label}</text>
            </g>
          </g>
        </g>
      ))}
      <path d="M6 20Q-2 9 14 6M112 47Q123 55 107 63M7 97Q-1 110 21 115" fill="none" stroke="#ffae27" strokeLinecap="round" />
      <path fill="#ffb321" d="M24 2L26 7L30 8L26 9L24 14L23 9L18 8L23 7ZM113 35L115 40L119 41L115 42L113 47L112 42L107 41L112 40Z" />
    </svg>
  )
}

function SpaceCoder() {
  return (
    <>
      <Image className="space-coder" src="/space-coder.webp" width={288} height={288} alt="" unoptimized loading="eager" />
      <svg className="orbit" viewBox="0 0 120 120" shapeRendering="crispEdges" aria-hidden="true">
        <g className="saturn">
          <circle cx="99" cy="15" r="10" fill="#fc755c" stroke="#29245d" strokeWidth="2" />
          <path fill="#ffca55" d="M91 11H96V8H103V12H97V15H91Z" />
          <path fill="#8c3a91" d="M95 21H102V17H108V21H105V24H95Z" />
          <ellipse cx="99" cy="15" rx="16" ry="3" transform="rotate(-24 99 15)" fill="none" stroke="#ffac26" strokeWidth="2.5" />
        </g>
        <g className="earth">
          <circle cx="103" cy="100" r="10" fill="#4583f5" stroke="#242454" strokeWidth="2" />
          <path fill="#a3d957" d="M96 94H103V97H100V101H94V97H96ZM107 94H110V98H112V103H109V106H106V101H103V98H107Z" />
        </g>
        {[[14, 19], [11, 94], [111, 44], [84, 111], [6, 42], [72, 6]].map(([x, y], index) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${index < 2 ? 1 : .6})`}>
            <path className="space-star" style={{ animationDelay: index * .24 + .3 + 's' }} fill="#ffc22d" stroke="#aa550e" d="M-1 -6H1V-2H3V-1H5V1H2V3H1V6H-1V2H-3V1H-5V-1H-2V-3H-1Z" />
          </g>
        ))}
      </svg>
    </>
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
          {index === 0 ? <GlassStack /> : <SpaceCoder />}
        </SketchButton>
      ))}
    </div>
  )
}
