export type BackgroundItem = {
  slug: string
  title: string
  subtitle: string
  period?: string
  highlights: string[]
  links?: { label: string; href: string }[]
}

export const background: BackgroundItem[] = [
  {
    slug: 'education',
    title: 'Education',
    subtitle: 'Computer Science & Engineering',
    period: '2021–2027',
    highlights: [
      'B.Tech in Computer Science and Engineering, Prasad V. Potluri Siddhartha Institute of Technology (2024–2027).',
      'Diploma in Computer Engineering, Dr. B. R. A. G. M. R. Polytechnic (2021–2024).',
    ],
  },
  {
    slug: 'hackathons',
    title: 'Hackathons',
    subtitle: 'Hack-N-Go, ReWear, and Threadly',
    highlights: [
      'First runner-up as a solo participant at Hack-N-Go, a national hackathon powered by TheSmartBridge and MongoDB.',
      'Finalist at Odoo Hackathon 2025 with ReWear and at 2-Fast-2-Hack 2025 with Threadly.',
    ],
    links: [
      { label: 'ReWear on GitHub', href: 'https://github.com/lakshmanbhukya/ReWear-A-Hackthon-Project' },
      { label: 'Threadly on GitHub', href: 'https://github.com/lakshmanbhukya/Threadly---A-Hackthon-Project' },
    ],
  },
  {
    slug: 'certifications',
    title: 'Certifications',
    subtitle: 'AWS, Spring Boot, and databases',
    highlights: [
      'AWS Certified Cloud Practitioner (CLF-C02), AWS (2026).',
      'AWS Generative AI Foundations, AWS Academy (2026).',
      'Spring Basics for Spring Boot, Infosys SpringBoard (2026).',
      'Database Management System, NPTEL (2025).',
    ],
  },
  {
    slug: 'skills',
    title: 'Technical Skills',
    subtitle: 'Full-stack development, AI, and cloud',
    highlights: [
      'Java, JavaScript, TypeScript, Python, and SQL.',
      'React, Next.js, Tailwind CSS, Spring Boot, and Express.',
      'MongoDB Atlas, PostgreSQL, MySQL, Redis, and vector search for retrieval-augmented generation.',
      'AWS, Docker, and GitHub Actions. I’ve also helped troubleshoot deployment configuration and secret management.',
    ],
  },
]
