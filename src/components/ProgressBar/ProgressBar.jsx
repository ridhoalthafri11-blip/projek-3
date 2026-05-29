import styles from './ProgressBar.module.css'

function ProgressBar({ current, target, progress }) {
  return (
    <section className={styles.progressCard}>
      <div className={styles.headerRow}>
        <div>
          <p className={styles.eyebrow}>Progress Hafalan</p>
          <h2 className={styles.title}>Target Mingguan</h2>
        </div>
        <span className={styles.percentBadge}>{Math.round(progress)}%</span>
      </div>

      <div className={styles.metaRow}>
        <p className={styles.metaText}>{current} / {target} Hafalan</p>
        <p className={styles.metaText}>{Math.round(progress)}% selesai</p>
      </div>

      <div className={styles.barTrack} aria-hidden="true">
        <div className={styles.barFill} style={{ width: `${progress}%` }} />
      </div>

      <p className={styles.summaryText}>Semakin tinggi progress, semakin dekat dengan target hafalan.</p>
    </section>
  )
}

export default ProgressBar
