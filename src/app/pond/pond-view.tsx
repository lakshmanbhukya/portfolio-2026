import '@fontsource/pixelify-sans/latin-600.css'
import { PondCanvas } from './pond-canvas'
import styles from './pond.module.css'

export function PondView({ onClose }: { onClose?: () => void }) {
  return (
    <div className={styles.frame}>
      <PondCanvas />
      {onClose ? (
        <button type="button" className={styles.close} aria-label="Close pond" onClick={onClose}>×</button>
      ) : (
        /* eslint-disable-next-line @next/next/no-html-link-for-pages */
        <a href="/#pond" className={styles.close} aria-label="Return to the homepage pond invitation">×</a>
      )}
    </div>
  )
}
