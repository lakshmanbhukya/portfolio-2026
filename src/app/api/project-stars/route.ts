import { allProjects } from '@/content/projects'

export async function GET() {
  const results = await Promise.all(allProjects.map(async ({ slug, repository }) => {
    const url = new URL(repository)
    if (url.hostname !== 'github.com' || !/^\/[\w.-]+\/[\w.-]+\/?$/.test(url.pathname)) return null

    try {
      const response = await fetch(`https://api.github.com/repos${url.pathname.replace(/\/$/, '')}`, {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      })
      if (!response.ok) return null

      const data = await response.json()
      const count = data.stargazers_count
      if (typeof count === 'number' && Number.isSafeInteger(count) && count >= 0) {
        return [slug, count] as const
      }
    } catch {
      // Leave this repository's count absent when GitHub is unreachable.
    }
    return null
  }))

  const counts = results.filter((result) => result !== null)
  const complete = counts.length === allProjects.length
  return Response.json(Object.fromEntries(counts), {
    headers: { 'Cache-Control': complete ? 'public, max-age=300, s-maxage=3600' : 'no-store' },
  })
}
