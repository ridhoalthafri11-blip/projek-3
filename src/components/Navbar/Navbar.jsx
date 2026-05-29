import styles from './Navbar.module.css'

function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.brandBlock}>
        <div className={styles.logo} aria-hidden="true">☁️</div>
        <div>
          <p className={styles.brandName}>SkyCast</p>
          <p className={styles.brandSubtitle}>Weather Dashboard</p>
        </div>
      </div>

      <label className={styles.searchWrapper}>
        <span className={styles.searchIcon} aria-hidden="true">🔎</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search city"
          aria-label="Search city"
        />
      </label>
    </header>
  )
}

export default Navbar
