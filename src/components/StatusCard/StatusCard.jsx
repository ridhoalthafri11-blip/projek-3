import styles from './StatusCard.module.css'

function StatusCard({ title, body, accentClass }) {
  return (
    <section className={`${styles.statusCard} ${styles[accentClass] || ''}`}>
      <div className={styles.iconWrap}>✨</div>
      <div className={styles.content}>
        <p className={styles.statusTitle}>{title}</p>
        <p className={styles.statusBody}>{body}</p>
      </div>
    </section>
  )
}

export default StatusCard
