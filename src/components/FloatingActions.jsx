import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { FiEdit3, FiPhone } from 'react-icons/fi'
import college from '../data/college.json'
import styles from '../css/FloatingActions.module.css'

function FloatingActions() {
  const info = college.college
  const phoneHref = `tel:${info.phone.replace(/\s+/g, '')}`
  const whatsappHref = `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(
    'Assalam-o-Alaikum! I want information about admissions at Riphah Kot Momin.',
  )}`

  return (
    <div className={styles.wrap} aria-label="Quick contact actions">
      <Link to="/admissions" className={`${styles.btn} ${styles.admit}`} title="Quick Admission">
        <FiEdit3 className={styles.admitIcon} />
        <span>Quick Admission</span>
      </Link>
      <a href={phoneHref} className={`${styles.btn} ${styles.call}`} aria-label="Call campus">
        <FiPhone />
      </a>
      <a
        href={whatsappHref}
        className={`${styles.btn} ${styles.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  )
}

export default FloatingActions
