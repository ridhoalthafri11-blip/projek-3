import styles from './WeatherDetail.module.css'

function WeatherDetail({ details = [] }) {
  return (
    <section className={styles.grid} aria-label="Weather details">
      {details.map((item) => (
        <article className={styles.card} key={item.label}>
          <p className={styles.label}>{item.label}</p>
          <p className={styles.value}>{item.value}</p>
        </article>
      ))}
    </section>
  )
}

export default WeatherDetail
