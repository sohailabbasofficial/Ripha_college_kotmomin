import styles from '../css/LoadingSpinner.module.css'

function LoadingSpinner() {
  return (
    <div className={styles.wrap} role="status" aria-label="Loading">
      <div className={styles.spinner} />
      <p>Loading...</p>
    </div>
  )
}

export default LoadingSpinner
