import Link from 'next/link'
import { site } from '@/content/site'
import { posts } from '@/content/posts'
import { GitHubPreview } from '@/components/github-preview'
import { Section } from '@/components/section'
import { ProfilePreview } from '@/components/profile-preview'
import { PondGame } from '@/components/home/pond-game'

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
        Recently I built <Link href={`/blog/${posts[0].slug}`}>AtlasMind</Link>, a tool that lets you explore MongoDB
        by asking questions in text or by voice.
      </div>
      <div className="home-contacts flex flex-col gap-4 pt-4">
        <div>
          I’m on{' '}
          <ProfilePreview {...twitter} label="Twitter" name={site.name} detail={site.twitterHandle} />{' '}
          and{' '}
          <ProfilePreview {...linkedIn} name={site.name} detail={site.role} />{' '}
          if you want to reach out.
        </div>
        <div>
          You can read my <Link href="/text">background</Link>, or{' '}
          <a href={chatGptHref} target="_blank" rel="noreferrer">ask ChatGPT</a>{' '}
          about my work.
        </div>
        <div>
          Most of my code is on{' '}
          <span className="github-line inline-block">
            <GitHubPreview username={site.githubUsername} name={site.name} suffix="." />
            <PondGame />
          </span>
        </div>
      </div>
    </Section>
  )
}
