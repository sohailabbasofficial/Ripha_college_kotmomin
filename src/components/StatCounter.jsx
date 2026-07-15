import { useEffect, useRef, useState } from 'react'
import college from '../data/college.json'
import styles from '../css/Home.module.css'

function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return undefined

    let frame = 0
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.floor(eased * target))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])

  return value
}

function StatItem({ label, value, suffix, active }) {
  const count = useCountUp(value, active)
  return (
    <div className={styles.stat}>
      <strong>
        {count.toLocaleString()}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

function StatCounter() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`container ${styles.stats}`} ref={ref}>
      <div className={styles.statsGrid}>
        {college.stats.map((stat) => (
          <StatItem
            key={stat.label}
            label={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            active={active}
          />
        ))}
      </div>
    </section>
  )
}

export default StatCounter
