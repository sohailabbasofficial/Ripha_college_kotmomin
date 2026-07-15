import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import slides from '../data/slides.json'
import styles from '../css/HeroSlider.module.css'

const FALLBACK =
  'https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80'

function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const goTo = (next) => {
    setIndex((next + slides.length) % slides.length)
  }

  const slide = slides[index]

  return (
    <section className={styles.slider} aria-roledescription="carousel">
      {slides.map((item, i) => (
        <div
          key={item.id}
          className={`${styles.slideBg} ${i === index ? styles.activeBg : ''}`}
          aria-hidden="true"
        >
          <img
            src={failed[item.id] ? FALLBACK : item.image}
            alt=""
            className={styles.slideImage}
            loading={i === 0 ? 'eager' : 'lazy'}
            onError={() => setFailed((prev) => ({ ...prev, [item.id]: true }))}
          />
          <div className={styles.slideOverlay} />
        </div>
      ))}

      <div className={`container ${styles.content}`}>
        <p className={styles.kicker}>{slide.subtitle}</p>
        <h1 key={`title-${slide.id}`} className={styles.title}>
          {slide.title}
        </h1>
        <p key={`text-${slide.id}`} className={styles.text}>
          {slide.text}
        </p>
        <div className={styles.actions}>
          <Link to={slide.ctaLink} className="btn btn-light">
            {slide.cta} <FiArrowRight />
          </Link>
          <Link to="/admissions" className={`btn ${styles.admitBtn}`}>
            Quick Admission
          </Link>
          <a href={`tel:+923001234567`} className={`btn ${styles.callBtn}`}>
            Call Now
          </a>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.navBtn} ${styles.prev}`}
        aria-label="Previous slide"
        onClick={() => goTo(index - 1)}
      >
        <FiChevronLeft />
      </button>
      <button
        type="button"
        className={`${styles.navBtn} ${styles.next}`}
        aria-label="Next slide"
        onClick={() => goTo(index + 1)}
      >
        <FiChevronRight />
      </button>

      <div className={styles.dots} role="tablist" aria-label="Slider pagination">
        {slides.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className={styles.wave} />
    </section>
  )
}

export default HeroSlider
