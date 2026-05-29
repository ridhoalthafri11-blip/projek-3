import styles from './WeatherCard.module.css'

const weatherIcons = {
  Sunny: '☀️',
  Rainy: '🌧️',
  Cloudy: '☁️',
}

function WeatherCard({ city, temperature, condition, detailLabel = 'Weather Overview' }) {
  const icon = weatherIcons[condition] || '🌤️'

  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <div>
          <p className={styles.overline}>{detailLabel}</p>
          <h1 className={styles.city}>{city}</h1>
        </div>
        <div className={styles.iconBadge} aria-hidden="true">{icon}</div>
      </div>

      <div className={styles.temperatureBlock}>
        <p className={styles.temperature}>{temperature}</p>
        <p className={styles.condition}>{condition}</p>
      </div>

      <div className={styles.metaRow}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Local time</span>
          <span className={styles.metaValue}>10:30 AM</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Feels like</span>
          <span className={styles.metaValue}>31°C</span>
        </div>
      </div>
    </article>
  )
}

export default WeatherCard
