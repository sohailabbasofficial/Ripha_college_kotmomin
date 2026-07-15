import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import styles from '../css/PageHero.module.css'

function PageHero({ title, subtitle, crumbs = [] }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label}>
              <FiChevronRight />
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow">Riphah Kot Momin</p>
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
    </section>
  )
}

export default PageHero
