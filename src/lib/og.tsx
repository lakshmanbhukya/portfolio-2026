import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const OG_SIZE = { width: 1200, height: 630 }

export function loadOgFont() {
  const data = readFileSync(join(process.cwd(), 'src/assets/og/geist-400.ttf'))
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer
}
