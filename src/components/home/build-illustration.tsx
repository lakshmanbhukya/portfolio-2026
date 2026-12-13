export function BuildIllustration({ kind }: { kind: 'interface' | 'api' }) {
  const wireframe = kind === 'interface'

  return (
    <figure className="build-illustration rounded-xl border border-line bg-page p-3 text-fg shadow-lg">
      <svg viewBox="0 0 176 78" fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
        {wireframe ? (
          <>
            <path d="M11 17h154M11 61h154M34 5v68m104-68v68" stroke="currentColor" opacity=".25" strokeDasharray="2 4" />
            <path className="illustration-trace" pathLength="1" d="M42 10h91a5 5 0 0 1 5 5v48a5 5 0 0 1-5 5H39a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5h3Zm-8 13h104M63 23v45M43 32h11m-11 8h7m-7 8h11" stroke="currentColor" />
            <path className="illustration-detail" d="M72 32h57v15H72zM72 54h25v7H72zM104 54h25v7h-25z" stroke="currentColor" fill="var(--surface)" />
          </>
        ) : (
          <>
            <path d="M30 39h30c7 0 9-14 16-14h24c7 0 9 14 16 14h30" stroke="currentColor" opacity=".45" />
            <path className="illustration-pulse" pathLength="100" d="M30 39h30c7 0 9-14 16-14h24c7 0 9 14 16 14h30" stroke="currentColor" strokeWidth="3" />
            <path d="M8 30h22v18H8zM13 36l3 3-3 3m7 0h5M78 17h20v16H78zM83 25h10M146 30h22v18h-22zM151 36h12m-12 6h8" fill="var(--page)" stroke="currentColor" />
            <circle cx="30" cy="39" r="2" fill="currentColor" />
            <circle cx="146" cy="39" r="2" fill="currentColor" />
          </>
        )}
      </svg>
      <figcaption className="mt-1 text-xs text-muted">{wireframe ? 'Interface wireframe' : 'Client → API → response'}</figcaption>
    </figure>
  )
}
