import styles from './Forecast.module.css'

const weatherIcons = {
  Sunny: '☀️',
  Rainy: '🌧️',
  Cloudy: '☁️',
}

function Forecast({ forecast = [] }) {
  return (
    <section className={styles.forecastGrid} aria-label="Weather forecast">
      {forecast.map((item) => (
        <article className={styles.card} key={item.day}>
          <p className={styles.day}>{item.day}</p>
          <p className={styles.icon} aria-hidden="true">
            {weatherIcons[item.weather] || '🌤️'}
          </p>
          <p className={styles.temp}>{item.temp}</p>
          <p className={styles.weather}>{item.weather}</p>
        </article>
      ))}
    </section>
  )
}

export default Forecast
