import Forecast from '../components/Forecast/Forecast'
import Navbar from '../components/Navbar/Navbar'
import WeatherCard from '../components/WeatherCard/WeatherCard'
import WeatherDetail from '../components/WeatherDetail/WeatherDetail'
import weatherData from '../data/weatherData'
import styles from './Dashboard.module.css'

function Dashboard() {
  const detailItems = [
    { label: 'Humidity', value: weatherData.humidity },
    { label: 'Wind Speed', value: weatherData.wind },
    { label: 'Pressure', value: weatherData.pressure },
    { label: 'UV Index', value: weatherData.uvIndex },
  ]

  return (
    <div className={styles.dashboard}>
      <Navbar />

      <section className={styles.mainGrid}>
        <div className={styles.heroCard}>
          <WeatherCard
            city={weatherData.city}
            temperature={weatherData.temperature}
            condition={weatherData.condition}
            detailLabel="Today"
          />
        </div>

        <div className={styles.detailsPanel}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>Weather Details</p>
              <h2 className={styles.sectionTitle}>Live conditions</h2>
            </div>
          </div>
          <WeatherDetail details={detailItems} />
        </div>
      </section>

      <section className={styles.forecastSection}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>Forecast</p>
            <h2 className={styles.sectionTitle}>5-day outlook</h2>
          </div>
          <p className={styles.sectionHint}>Updated moments ago</p>
        </div>
        <Forecast forecast={weatherData.forecast} />
      </section>
    </div>
  )
}

export default Dashboard
