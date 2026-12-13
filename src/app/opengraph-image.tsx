import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { OG_SIZE } from '@/lib/og'

export const alt = 'Lakshman | Full-Stack Developer'
export const size = OG_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const image = await readFile(join(process.cwd(), 'src/assets/og/lakshman.png'))
  return new Response(image, { headers: { 'Content-Type': contentType } })
}
