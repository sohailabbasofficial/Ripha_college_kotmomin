import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiChevronDown, FiMail, FiMenu, FiPhone, FiX } from 'react-icons/fi'
import college from '../data/college.json'
import Logo from './Logo'
import styles from '../css/Navbar.module.css'

const academicLinks = [
  { to: '/programs', label: 'Academic Programs' },
  { to: '/departments', label: 'Departments' },
  { to: '/faculty', label: 'Faculty Members' },
  { to: '/admissions', label: 'Admissions' },
]

const facilityLinks = [
  { to: '/library', label: 'Library' },
  { to: '/classrooms', label: 'Classrooms' },
  { to: '/computer-labs', label: 'Computer Labs' },
  { to: '/bio-lab', label: 'Bio Lab' },
  { to: '/cafeteria', label: 'Cafeteria' },
  { to: '/sports', label: 'Sports' },
]

const campusLinks = [
  { to: '/events', label: 'Events' },
  { to: '/campus-tour', label: 'Campus Tour' },
  { to: '/student-portal', label: 'Student Portal' },
  { to: '/designers', label: 'Website Designers' },
]

function Dropdown({ label, links, open, onToggle, onNavigate, mobile = false }) {
  return (
    <div className={`${styles.dropdown} ${open ? styles.open : ''} ${mobile ? styles.dropdownMobile : ''}`}>
      <button
        type="button"
        className={styles.dropdownBtn}
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{label}</span>
        <FiChevronDown className={styles.chevron} aria-hidden="true" />
      </button>
      <div className={styles.dropdownMenu} role="menu">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onNavigate}
            role="menuitem"
            className={({ isActive }) => (isActive ? styles.active : undefined)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()
  const info = college.college
  const phoneHref = `tel:${info.phone.replace(/\s+/g, '')}`

  useEffect(() => {
    setMenuOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setOpenMenu(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const onClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null)
      }
    }
    if (!menuOpen) {
      document.addEventListener('mousedown', onClickOutside)
    }
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [menuOpen])

  const closeAll = () => {
    setMenuOpen(false)
    setOpenMenu(null)
  }

  const toggleDropdown = (key) => {
    setOpenMenu((current) => (current === key ? null : key))
  }

  const toggleMobileMenu = () => {
    setMenuOpen((value) => {
      if (value) setOpenMenu(null)
      return !value
    })
  }

  return (
    <header
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuActive : ''}`}
      ref={navRef}
    >
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            <a href={phoneHref} className={styles.topLink}>
              <FiPhone /> <span>{info.phone}</span>
            </a>
            <a href={`mailto:${info.email}`} className={`${styles.topLink} ${styles.topEmail}`}>
              <FiMail /> <span>{info.email}</span>
            </a>
          </div>
          <div className={styles.topBarRight}>
            <span className={styles.topHours}>{info.hours}</span>
          </div>
        </div>
      </div>

      <div className={styles.mainBarWrap}>
        <div className={`container ${styles.mainBar}`}>
          <Logo size="md" onClick={closeAll} />

          <div className={styles.desktopCtas}>
            <Link to="/admissions" className={styles.admitCta}>
              Quick Admission
            </Link>
            <a href={phoneHref} className={styles.callCta}>
              Call
            </a>
          </div>

          <button
            type="button"
            className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ''}`}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={toggleMobileMenu}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        aria-label="Close menu"
        onClick={closeAll}
        tabIndex={menuOpen ? 0 : -1}
      />

      <nav
        className={`${styles.navDrawer} ${menuOpen ? styles.navDrawerOpen : ''}`}
        aria-label="Main navigation"
      >
        <div className={styles.drawerHeader}>
          <span>Menu</span>
          <button type="button" className={styles.drawerClose} onClick={closeAll} aria-label="Close">
            <FiX />
          </button>
        </div>

        <div className={styles.navLinks}>
          <NavLink to="/" end onClick={closeAll} className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeAll} className={({ isActive }) => (isActive ? styles.active : undefined)}>
            About Us
          </NavLink>
          <NavLink
            to="/principal-message"
            onClick={closeAll}
            className={({ isActive }) => (isActive ? styles.active : undefined)}
          >
            Principal
          </NavLink>

          <Dropdown
            label="Academics"
            links={academicLinks}
            open={openMenu === 'academics'}
            onToggle={() => toggleDropdown('academics')}
            onNavigate={closeAll}
            mobile
          />
          <Dropdown
            label="Facilities"
            links={facilityLinks}
            open={openMenu === 'facilities'}
            onToggle={() => toggleDropdown('facilities')}
            onNavigate={closeAll}
            mobile
          />
          <Dropdown
            label="Campus Life"
            links={campusLinks}
            open={openMenu === 'campus'}
            onToggle={() => toggleDropdown('campus')}
            onNavigate={closeAll}
            mobile
          />

          <NavLink to="/contact" onClick={closeAll} className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Contact
          </NavLink>
        </div>

        <div className={styles.mobileCtas}>
          <Link to="/admissions" className={styles.admitCta} onClick={closeAll}>
            Quick Admission
          </Link>
          <a href={phoneHref} className={styles.callCta} onClick={closeAll}>
            <FiPhone /> Call Campus
          </a>
        </div>
      </nav>

      <nav className={styles.desktopNav} aria-label="Desktop navigation">
        <div className={`container ${styles.desktopNavInner}`}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            About Us
          </NavLink>
          <NavLink to="/principal-message" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Principal
          </NavLink>
          <Dropdown
            label="Academics"
            links={academicLinks}
            open={openMenu === 'academics'}
            onToggle={() => toggleDropdown('academics')}
            onNavigate={closeAll}
          />
          <Dropdown
            label="Facilities"
            links={facilityLinks}
            open={openMenu === 'facilities'}
            onToggle={() => toggleDropdown('facilities')}
            onNavigate={closeAll}
          />
          <Dropdown
            label="Campus Life"
            links={campusLinks}
            open={openMenu === 'campus'}
            onToggle={() => toggleDropdown('campus')}
            onNavigate={closeAll}
          />
          <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Contact
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
