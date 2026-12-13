export type PostBlock = {
  type: 'paragraph' | 'heading' | 'blockquote' | 'code' | 'list' | 'demo'
  content: string
}

export type Post = {
  slug: string
  title: string
  date: string
  description: string
  cover?: string
  tags: string[]
  content: PostBlock[]
}
