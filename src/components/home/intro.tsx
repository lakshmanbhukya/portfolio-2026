import Link from 'next/link'
import { site } from '@/content/site'
import { posts } from '@/content/posts'
import { GitHubPreview } from '@/components/github-preview'
import { Section } from '@/components/section'
import { ProfilePreview } from '@/components/profile-preview'
import { PondGame } from '@/components/home/pond-game'
import { CopyEmail } from '@/components/home/copy-email'

export function Intro() {
  const [, linkedIn, twitter] = site.links
  const chatGptHref = `https://chatgpt.com/?q=${encodeURIComponent(`Tell me about ${site.name} and the projects at https://github.com/${site.githubUsername}`)}`

  return (
    <Section order={0} className="home-intro relative z-10 flex flex-1 flex-col text-muted">
      <div>
        I study computer science and build web apps, from the interfaces people use
        to the APIs and databases behind them.
      </div>
      <div>
        I built <Link href={`/blog/${posts[0].slug}`}>AtlasMind</Link> so you can explore MongoDB
        by typing a question or asking it out loud.
      </div>
      <div className="home-contacts">
        <span className="contact-prose">Reach me on </span>
        <ProfilePreview {...twitter} label="X" name={site.name} detail={site.twitterHandle} />{' '}
        <span className="contact-prose">or </span>
        <ProfilePreview {...linkedIn} name={site.name} detail={site.role} />
        <span className="contact-prose">, email me at </span>
        <CopyEmail />
        <span className="contact-prose">, or ask </span>
        <a href={chatGptHref} target="_blank" rel="noreferrer">ChatGPT</a>
        <span className="contact-prose"> about my work.</span>
      </div>
      <div>
        <span className="contact-prose">See more of my code on </span>
        <span className="github-line inline-block">
          <GitHubPreview username={site.githubUsername} name={site.name} suffix="." />
          <PondGame />
        </span>
      </div>
    </Section>
  )
}
