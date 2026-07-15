import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import styles from '../css/Logo.module.css'

function Logo({ size = 'md', showText = true, onClick }) {
  const sizeClass = styles[size] || styles.md

  const content = (
    <>
      <img src={logo} alt="Riphah International College logo" className={`${styles.img} ${sizeClass}`} />
      {showText ? (
        <div className={styles.text}>
          <strong>Riphah International College</strong>
          <span>Kot Momin Campus</span>
        </div>
      ) : null}
    </>
  )

  if (onClick !== undefined) {
    return (
      <Link to="/" className={styles.brand} onClick={onClick}>
        {content}
      </Link>
    )
  }

  return <div className={styles.brand}>{content}</div>
}

export default Logo
