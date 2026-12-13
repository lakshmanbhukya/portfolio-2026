export const ACTIVITY_WEEKS = 20
const DAYS_PER_WEEK = 7
const DAY_MS = 86_400_000

export type GitHubActivity = {
  levels: (number | null)[]
  total: number | null
}

export function parseGitHubActivity(html: string): GitHubActivity | null {
  const days = new Map<number, number>()

  for (const [cell] of html.matchAll(/<td\b[^>]*\bContributionCalendar-day\b[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1]
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1]
    if (date && level !== undefined) {
      const day = Date.parse(date)
      if (Number.isFinite(day)) days.set(day, Number(level))
    }
  }

  if (days.size < ACTIVITY_WEEKS * DAYS_PER_WEEK) return null

  const lastDay = Math.max(...days.keys())
  const lastWeek = lastDay - new Date(lastDay).getUTCDay() * DAY_MS
  const firstWeek = lastWeek - (ACTIVITY_WEEKS - 1) * DAYS_PER_WEEK * DAY_MS
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/i)?.[1]

  return {
    levels: Array.from({ length: ACTIVITY_WEEKS * DAYS_PER_WEEK }, (_, index) =>
      days.get(firstWeek + index * DAY_MS) ?? null,
    ),
    total: total ? Number(total.replaceAll(',', '')) : null,
  }
}
