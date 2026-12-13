const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

// '2026-08-24' -> '24 August 2026'
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}
