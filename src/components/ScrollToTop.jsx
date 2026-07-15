import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { FiArrowUp } from 'react-icons/fi'
import styles from '../css/ScrollToTop.module.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button type="button" className={styles.btn} onClick={scrollUp} aria-label="Scroll to top">
      <FiArrowUp />
    </button>
  )
}

export default ScrollToTop
