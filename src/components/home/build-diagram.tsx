'use client'

import { useState } from 'react'
import { InlineReveal } from '@/components/inline-reveal'

const stages = [
  { name: 'Interface', input: 'Show open tasks' },
  { name: 'API', input: 'Filter by open status' },
  { name: 'Data', input: 'Return 3 sample tasks' },
] as const

export function BuildDiagram() {
  return (
    <InlineReveal label="how I build" variant="diagram" suffix=".">
      <QueryDemo />
    </InlineReveal>
  )
}

function QueryDemo() {
  const [run, setRun] = useState(0)

  return (
    <div className="build-diagram">
      <ol className="build-stages" key={run}>
        {stages.map(({ name, input }) => (
          <li key={name}>
            <span className="block text-sm font-medium text-fg">{name}</span>
            {run > 0 && <span className="block text-xs text-muted">{input}</span>}
          </li>
        ))}
      </ol>
      <button type="button" className="portfolio-action mt-3" onClick={() => setRun(run + 1)}>
        {run ? 'Replay sample query' : 'Run sample query'}
      </button>
      <p className="sr-only" aria-live="polite">{run ? 'Sample query returned 3 open tasks.' : ''}</p>
    </div>
  )
}
