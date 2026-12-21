const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
const twitterHandle = '@l4kshman'
const githubUsername = 'lakshmanbhukya'

export const site = {
  name: 'Lakshman Bhukya',
  email: 'lakshmannaikbhukya17@gmail.com',
  role: 'Full-Stack Developer',
  url: new URL(
    configuredSiteUrl ?? (productionHost ? `https://${productionHost}` : 'http://localhost:3000'),
  ).origin,
  description:
    'Lakshman Bhukya is a computer science undergraduate building full-stack applications, APIs, and AI-powered tools.',
  intro: {
    lead: 'I’m a computer science undergraduate building full-stack applications, from',
    middle: 'and',
    end: 'to databases and deployment.',
    projects: 'Recently I built a tool for exploring MongoDB by text or voice, a URL shortener with Redis-backed redirects, and an open-source avatar API.',
  },
  twitterHandle,
  githubUsername,
  links: [
    { label: 'GitHub', href: `https://github.com/${githubUsername}` },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lakshmanbhukya/' },
    { label: 'X', href: `https://x.com/${twitterHandle.slice(1)}` },
  ],
} as const
