import { site } from '@/content/site'
import { parseGitHubActivity } from '@/lib/github-activity'

export async function GET() {
  try {
    const response = await fetch(`https://github.com/users/${site.githubUsername}/contributions`, {
      headers: { Accept: 'text/html', 'Accept-Language': 'en-US' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (response.ok) {
      const activity = parseGitHubActivity(await response.text())
      if (activity) {
        return Response.json(activity, {
          headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' },
        })
      }
    }
  } catch {
    // The portfolio and profile link remain available when GitHub is unreachable.
  }

  return Response.json({ error: 'GitHub activity unavailable' }, { status: 503 })
}
