import { Link } from 'react-router-dom'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import college from '../data/college.json'
import Logo from './Logo'
import styles from '../css/Footer.module.css'

function Footer() {
  const year = new Date().getFullYear()
  const info = college.college

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>
            <Logo size="sm" showText={false} />
            <div>
              <h3>{info.fullName}</h3>
              <p>{info.tagline}</p>
            </div>
          </div>
          <p>
            A student-centered campus delivering quality education, modern facilities,
            and values-based learning in Kot Momin.
          </p>
        </div>

        <div className={styles.col}>
          <h4>Quick Links</h4>
          <Link to="/about">About Us</Link>
          <Link to="/admissions">Admissions</Link>
          <Link to="/programs">Academic Programs</Link>
          <Link to="/student-portal">Student Portal</Link>
          <Link to="/designers">Website Designers</Link>
        </div>

        <div className={styles.col}>
          <h4>Explore</h4>
          <Link to="/departments">Departments</Link>
          <Link to="/faculty">Faculty</Link>
          <Link to="/events">Events</Link>
          <Link to="/campus-tour">Campus Tour</Link>
          <Link to="/library">Library</Link>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <ul className={styles.contact}>
            <li>
              <FiMapPin />
              <span>{info.address}</span>
            </li>
            <li>
              <FiPhone />
              <span>{info.phone}</span>
            </li>
            <li>
              <FiMail />
              <span>{info.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} {info.fullName}. All rights reserved.</p>
        <p>Frontend demo with dummy data — React + JSX</p>
      </div>
    </footer>
  )
}

export default Footer
