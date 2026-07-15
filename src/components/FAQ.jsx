import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import styles from '../css/FAQ.module.css'

function FAQ({ items, title = 'Frequently Asked Questions', subtitle = 'Quick answers to common questions.' }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null)

  return (
    <div>
      <div className="section-header">
        <p className="eyebrow">FAQ</p>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className={styles.list}>
        {items.map((item) => {
          const isOpen = openId === item.id
          return (
            <article key={item.id} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
              <button
                type="button"
                className={styles.question}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
              >
                {item.question}
                <FiChevronDown className={styles.icon} />
              </button>
              {isOpen ? <p className={styles.answer}>{item.answer}</p> : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default FAQ
