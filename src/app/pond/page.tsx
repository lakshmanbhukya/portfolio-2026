import { buildMetadata } from '@/lib/metadata'
import { PondView } from './pond-view'
import styles from './pond.module.css'

export const metadata = buildMetadata({
  title: 'Koi Pond',
  description: 'Watch five koi swim among the lily pads.',
  path: '/pond',
})

export default function PondPage() {
  return (
    <main id="main" tabIndex={-1} aria-label="Koi pond" className={styles.standalone}>
      <PondView />
    </main>
  )
}
