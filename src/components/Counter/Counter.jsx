import styles from './Counter.module.css'

function Counter({ count, onIncrement, onDecrement, onReset }) {
  return (
    <section className={styles.counterCard}>
      <div className={styles.counterTopRow}>
        <div>
          <p className={styles.eyebrow}>Hafalan Hari Ini</p>
          <h2 className={styles.title}>Penghitung Hafalan</h2>
        </div>
        <span className={styles.badge}>Realtime</span>
      </div>

      <div className={styles.countDisplay} aria-live="polite">
        <span className={styles.countValue}>{count}</span>
        <span className={styles.countLabel}>Ayat</span>
      </div>

      <p className={styles.helperText}>Tambah atau kurangi hafalan tanpa reload halaman.</p>

      <div className={styles.buttonGroup}>
        <button type="button" className={styles.secondaryButton} onClick={onDecrement}>
          -1 Hafalan
        </button>
        <button type="button" className={styles.primaryButton} onClick={onIncrement}>
          +1 Hafalan
        </button>
      </div>

      <button type="button" className={styles.resetButton} onClick={onReset}>
        Reset
      </button>
    </section>
  )
}

export default Counter
