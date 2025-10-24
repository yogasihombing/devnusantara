
import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

const NotFoundPage = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <span>404</span>
        <h1>We could not find that page.</h1>
        <p>Return to the homepage to keep exploring Dev Nusantara.</p>
        <Link to="/" className={styles.homeLink}>
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
