import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingActions from './FloatingActions'
import ScrollToTop from './ScrollToTop'
import LoadingSpinner from './LoadingSpinner'
import styles from '../css/Pages.module.css'

function Layout() {
  return (
    <div className={styles.layout}>
      <ScrollToTop />
      <Navbar />
      <main className={styles.main}>
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
      <span className="sr-only">
        <Link to="/designers">Website designers</Link>
      </span>
    </div>
  )
}

export default Layout
