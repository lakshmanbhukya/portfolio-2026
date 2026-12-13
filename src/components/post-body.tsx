import type { ReactNode } from 'react'
import { highlight } from 'sugar-high'
import type { PostBlock } from '@/content/posts/types'

const INLINE_PATTERN = /`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g

// Renders `inline code` and [label](https://url) inside a block of text.
function renderInlineText(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0

    if (index > last) nodes.push(text.slice(last, index))

    if (match[1] !== undefined) {
      nodes.push(<code key={index}>{match[1]}</code>)
    } else {
      nodes.push(
        <a
          key={index}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
        >
          {match[2]}
        </a>,
      )
    }

    last = index + match[0].length
  }

  if (last < text.length) nodes.push(text.slice(last))

  return nodes
}

function toAnchorId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function renderBlock(block: PostBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return <p key={index}>{renderInlineText(block.content)}</p>
    case 'heading':
      return (
        <h2 key={index} id={toAnchorId(block.content)} className="scroll-mt-20">
          {renderInlineText(block.content)}
        </h2>
      )
    case 'code':
      return (
        <pre key={index} className="font-mono">
          <code dangerouslySetInnerHTML={{ __html: highlight(block.content) }} />
        </pre>
      )
    case 'list':
      return (
        <ul key={index}>
          {block.content
            .split('\n')
            .filter((line) => line.trim() !== '')
            .map((line, lineIndex) => (
              <li key={lineIndex}>{renderInlineText(line)}</li>
            ))}
        </ul>
      )
    case 'blockquote':
      return (
        <blockquote key={index}>{renderInlineText(block.content)}</blockquote>
      )
    case 'demo':
      return null
  }
}

export function PostBody({ content }: { content: PostBlock[] }) {
  return <>{content.map(renderBlock)}</>
}
