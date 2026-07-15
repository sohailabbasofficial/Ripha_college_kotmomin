import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'
import styles from '../css/NotFound.module.css'

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <p className={styles.code}>404</p>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">
          <FiHome /> Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
