import type { Post } from './types'
import { post as atlasMindCaseStudy } from './how-atlasmind-turns-questions-into-mongodb-queries'

export const posts: Post[] = [atlasMindCaseStudy]

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
