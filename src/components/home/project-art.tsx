import { useId } from 'react'

// Inline layers for interaction. Standalone SVGs supply list previews and article covers.
export function ProjectArt({ slug }: { slug: string }) {
  const prefix = useId()
  switch (slug) {
    case 'atlasmind':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <pattern id={prefix + '-atlasmind-grid'} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0v24" className="edge" fill="none" opacity=".42" />
            </pattern>
            <radialGradient id={prefix + '-atlasmind-field'}>
              <stop stopColor="var(--panel)" />
              <stop offset="1" stopColor="var(--paper)" />
            </radialGradient>
          </defs>
          <path fill={`url(#${prefix}-atlasmind-field)`} d="M0 0h640v360H0z" />
          <path fill={`url(#${prefix}-atlasmind-grid)`} d="M0 0h640v360H0z" />
          <g fill="none" className="edge">
            <circle cx="320" cy="180" r="111" />
            <circle cx="320" cy="180" r="131" strokeDasharray="3 8" />
            <path d="M36 180h568M320 28v304" opacity=".58" />
          </g>
          <path d="M191 180h59m140 0h58" fill="none" stroke="var(--line)" strokeWidth="2.5" />
          <path className="signal" d="M191 180h59m140 0h58" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray="12 172" opacity="0" />
          <rect className="panel" x="62" y="131" width="132" height="98" rx="20" strokeWidth="2" />
          <path d="M85 183h8l5-16 8 30 9-35 7 21h12" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M144 175h28m-28 15h17" fill="none" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" opacity=".8" />
          <rect className="panel" x="251" y="111" width="138" height="138" rx="34" strokeWidth="2" />
          <circle cx="320" cy="180" r="49" fill="var(--wash)" className="core" />
          <g fill="none" className="ink" strokeWidth="3" strokeLinecap="round">
            <ellipse cx="320" cy="160" rx="27" ry="10" />
            <path d="M293 160v41c0 6 12 10 27 10s27-4 27-10v-41m-54 21c0 6 12 10 27 10s27-4 27-10" />
          </g>
          <rect className="panel" x="446" y="120" width="132" height="120" rx="22" strokeWidth="2" />
          <path d="M467 214h90m-90-22h90m-90-22h90m-90-22h90" fill="none" className="edge" />
          <g className="accent">
            <rect className="bar" x="473" y="190" width="13" height="24" rx="3" opacity=".66" />
            <rect className="bar" x="493" y="174" width="13" height="40" rx="3" opacity=".8" />
            <rect className="bar" x="513" y="181" width="13" height="33" rx="3" opacity=".72" />
            <rect className="bar" x="533" y="152" width="13" height="62" rx="3" />
          </g>
          <g className="accent">
            <circle cx="216" cy="180" r="4" />
            <circle cx="423" cy="180" r="4" />
            <circle cx="320" cy="69" r="3.5" />
            <circle cx="320" cy="291" r="3.5" />
          </g>
        </svg>
      )
    case 'daytrace':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <radialGradient id={prefix + '-daytrace-field'}>
              <stop stopColor="var(--page)" />
              <stop offset="1" stopColor="var(--paper)" />
            </radialGradient>
            <pattern id={prefix + '-daytrace-dots'} width="17" height="17" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--edge)" opacity=".72" />
            </pattern>
          </defs>
          <path fill={`url(#${prefix}-daytrace-field)`} d="M0 0h640v360H0z" />
          <path fill={`url(#${prefix}-daytrace-dots)`} d="M0 0h640v360H0z" />
          <ellipse cx="320" cy="286" rx="174" ry="24" fill="var(--wash)" opacity=".48" />
          <path d="M151 115q79-22 169 13 90-35 169-13l12 142q-83-19-181 17-98-36-181-17z" fill="var(--wash)" stroke="var(--edge)" strokeWidth="2" />
          <path d="M160 98q76-17 160 20 84-37 160-20l10 145q-81-20-170 18-89-38-170-18z" fill="var(--page)" stroke="var(--edge)" strokeWidth="2" />
          <path d="M320 119v141m-166-26q78-16 166 19 88-35 166-19" fill="none" stroke="var(--edge)" strokeWidth="2" />
          <path className="ribbon" d="M422 96q12-1 24 0l2 75-13-9-12 10z" fill="var(--accent)" />
          <path d="M187 133q35-3 64 7" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          <g fill="none" stroke="var(--line)" strokeWidth="2.8" strokeLinecap="round">
            <path className="writing" d="M187 151q53-3 105 16" />
            <path className="writing" d="M185 168q44-3 90 12" />
            <path className="writing" d="M184 185q53-2 106 17" />
            <path className="writing" d="M182 201q38-3 75 8" />
            <path className="writing" d="M348 151q34-13 60-14" />
            <path className="writing" d="M348 169q33-12 58-14" />
            <path className="writing" d="M347 189q52-20 106-16" />
            <path className="writing" d="M347 206q39-14 76-16" />
          </g>
          <g fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round">
            <path className="spark" d="M114 124v20m-10-10h20M516 95v22m-11-11h22M543 209v13m-6.5-6.5h13" />
            <path d="M119 227c-13-4-19-16-16-30-10 10-7 29 7 36 8 4 16 3 23-2-4-1-9-2-14-4z" stroke="var(--line)" />
          </g>
        </svg>
      )
    case 'openbot-avatars-api':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <radialGradient id={prefix + '-openbot-avatars-api-field'}>
              <stop stopColor="var(--panel)" />
              <stop offset="1" stopColor="var(--paper)" />
            </radialGradient>
          </defs>
          <path fill={`url(#${prefix}-openbot-avatars-api-field)`} d="M0 0h640v360H0z" />
          <g fill="none" stroke="var(--edge)">
            <ellipse cx="320" cy="180" rx="240" ry="108" />
            <ellipse cx="320" cy="180" rx="194" ry="135" strokeDasharray="3 8" />
            <path d="M41 180h558M320 26v308" opacity=".52" />
          </g>
          <g className="orbit" fill="var(--accent)">
            <circle cx="173" cy="86" r="5" />
            <circle cx="473" cy="269" r="5" />
            <circle cx="320" cy="45" r="3" />
            <circle cx="320" cy="315" r="3" />
          </g>
          <g className="avatar">
            <rect className="panel" x="104" y="132" width="96" height="96" rx="26" strokeWidth="2" />
            <path d="M124 174q0-11 11-11h34q11 0 11 11v19q0 11-11 11h-34q-11 0-11-11z" fill="var(--mint)" />
            <path d="M152 164v-10m-4 0h8m-15 32 3-4 3 4m10 0 3-4 3 4" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g className="avatar">
            <rect className="panel" x="221" y="81" width="198" height="198" rx="52" strokeWidth="2" />
            <path d="M246 169q0-38 38-38h72q38 0 38 38v34q0 34-34 34h-80q-34 0-34-34z" fill="var(--head)" />
            <path d="M320 132v-14m-8-3a8 8 0 1 0 16 0 8 8 0 1 0-16 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
            <rect x="264" y="157" width="112" height="51" rx="24" fill="var(--ink)" />
            <g className="eyes" fill="#fff5ff">
              <rect x="286" y="174" width="12" height="17" rx="6" />
              <rect x="342" y="174" width="12" height="17" rx="6" />
            </g>
            <path className="smile" d="M308 218q12 10 24 0" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" opacity=".52" />
          </g>
          <g className="avatar">
            <rect className="panel" x="440" y="132" width="96" height="96" rx="26" strokeWidth="2" />
            <circle cx="488" cy="182" r="27" fill="var(--peach)" />
            <path d="M475 176h1m24 0h1m-21 11q8 8 16 0" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="m507 154 2-6m3 10 6-2" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )
    case 'quicklink':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <pattern id={prefix + '-quicklink-ticks'} width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M13 10v6m-3-3h6" fill="none" stroke="var(--edge)" opacity=".6" />
            </pattern>
            <linearGradient id={prefix + '-quicklink-field'} x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="var(--panel)" />
              <stop offset="1" stopColor="var(--paper)" />
            </linearGradient>
            <path id={prefix + '-quicklink-split'} d="M355 180h28c26 0 26-53 55-53h34m-117 53h28c26 0 26 54 55 54h20" />
          </defs>
          <path fill={`url(#${prefix}-quicklink-field)`} d="M0 0h640v360H0z" />
          <path fill={`url(#${prefix}-quicklink-ticks)`} d="M0 0h640v360H0z" />
          <g fill="none" stroke="var(--edge)">
            <rect x="44" y="65" width="552" height="230" rx="38" strokeDasharray="4 8" />
            <circle cx="308" cy="180" r="83" />
            <path d="M45 180h550" opacity=".56" />
          </g>
          <use href={`#${prefix}-quicklink-split`} fill="none" stroke="var(--line)" strokeWidth="2.5" />
          <use href={`#${prefix}-quicklink-split`} className="pulse" fill="none" stroke="var(--accent)" strokeWidth="4" strokeDasharray="12 88" strokeLinecap="round" opacity="0" />
          <path d="M214 180h48" fill="none" stroke="var(--line)" strokeWidth="2.5" />
          <rect className="panel" x="64" y="148" width="151" height="64" rx="18" strokeWidth="2" />
          <circle cx="87" cy="180" r="5" fill="var(--accent)" />
          <path className="url" d="M103 174h70m-70 12h91" fill="none" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
          <rect className="panel" x="254" y="125" width="108" height="110" rx="31" strokeWidth="2" />
          <circle cx="308" cy="180" r="36" fill="var(--wash)" />
          <g transform="rotate(-39 308 180)" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round">
            <rect x="282" y="171" width="34" height="18" rx="9" />
            <rect x="300" y="171" width="34" height="18" rx="9" />
          </g>
          <g className="result">
            <rect className="panel" x="458" y="103" width="122" height="48" rx="15" strokeWidth="2" />
            <circle cx="480" cy="127" r="5" fill="var(--accent)" />
            <path d="M494 127h47m8 0h9" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
            <rect className="panel" x="458" y="187" width="94" height="94" rx="19" strokeWidth="2" />
            <g fill="none" stroke="var(--ink)" strokeWidth="3">
              <rect x="476" y="205" width="14" height="14" rx="2" />
              <rect x="519" y="205" width="14" height="14" rx="2" />
              <rect x="476" y="248" width="14" height="14" rx="2" />
            </g>
            <path fill="var(--accent)" d="M499 204h8v17h-8zm0 26h8v8h-8zm17-4h17v8h-17zm-40 2h14v8h-14zm25 18h14v16h-14zm22-4h10v20h-10z" />
          </g>
        </svg>
      )
    case 'rewear':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <radialGradient id={prefix + '-rewear-field'}>
              <stop stopColor="var(--panel)" />
              <stop offset="1" stopColor="var(--paper)" />
            </radialGradient>
            <pattern id={prefix + '-rewear-grid'} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0v24" fill="none" stroke="var(--edge)" opacity=".4" />
            </pattern>
          </defs>
          <path fill={`url(#${prefix}-rewear-field)`} d="M0 0h640v360H0z" />
          <path fill={`url(#${prefix}-rewear-grid)`} d="M0 0h640v360H0z" />
          <g fill="none" stroke="var(--edge)">
            <circle cx="320" cy="180" r="118" strokeDasharray="4 7" />
            <path d="M48 180h544" opacity=".55" />
          </g>
          <rect x="86" y="108" width="144" height="144" rx="22" fill="var(--panel)" stroke="var(--edge)" strokeWidth="2" />
          <rect x="410" y="108" width="144" height="144" rx="22" fill="var(--panel)" stroke="var(--edge)" strokeWidth="2" />
          <path d="M126 150h64l10 16-14 10-6-8v44h-44v-44l-6 8-14-10Z" fill="var(--wash)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M450 150h64l10 16-14 10-6-8v44h-44v-44l-6 8-14-10Z" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M254 156c36-28 96-28 132 0m-14-4 14 4-4-14M386 204c-36 28-96 28-132 0m14 4-14-4 4 14" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g className="tag" stroke="var(--ink)" strokeWidth="2">
            <path d="M178 146v14" />
            <path d="M178 155l13 10v28h-26v-28z" fill="var(--panel)" />
            <circle cx="178" cy="164" r="2" fill="var(--accent)" />
            <path d="M171 175h14m-14 6h9" />
          </g>
        </svg>
      )
    case 'threadly':
      return (
        <svg className="project-art" aria-hidden="true" viewBox="0 0 640 360">
          <defs>
            <radialGradient id={prefix + '-threadly-field'}>
              <stop stopColor="var(--panel)" />
              <stop offset="1" stopColor="var(--paper)" />
            </radialGradient>
            <pattern id={prefix + '-threadly-dots'} width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="var(--edge)" opacity=".7" />
            </pattern>
          </defs>
          <path fill={`url(#${prefix}-threadly-field)`} d="M0 0h640v360H0z" />
          <path fill={`url(#${prefix}-threadly-dots)`} d="M0 0h640v360H0z" />
          <path className="branch" pathLength="1" d="M148 112v138c0 16 12 28 28 28h46" fill="none" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
          <path className="branch" pathLength="1" d="M148 184h44" fill="none" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
          <rect x="116" y="72" width="380" height="66" rx="18" fill="var(--panel)" stroke="var(--edge)" strokeWidth="2" />
          <circle cx="152" cy="105" r="14" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
          <path d="M182 97h180M182 114h118" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          <rect x="192" y="156" width="320" height="58" rx="16" fill="var(--panel)" stroke="var(--edge)" strokeWidth="2" />
          <circle cx="224" cy="185" r="12" fill="var(--wash)" stroke="var(--line)" strokeWidth="2" />
          <path d="M250 178h164M250 194h98" fill="none" stroke="var(--line)" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="222" y="232" width="290" height="56" rx="16" fill="var(--panel)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="252" cy="260" r="11" fill="var(--accent)" />
          <path d="M276 253h152M276 268h88" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}
