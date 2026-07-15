import { useState } from 'react'
import styles from '../css/Gallery.module.css'

const FALLBACK =
  'https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=80'

function GalleryItem({ item }) {
  const [src, setSrc] = useState(item.image || FALLBACK)

  return (
    <figure className={`${styles.item} fade-in`}>
      <img
        src={src}
        alt={item.title}
        className={styles.photo}
        loading="lazy"
        onError={() => {
          if (src !== FALLBACK) setSrc(FALLBACK)
        }}
      />
      <figcaption className={styles.caption}>
        <strong>{item.title}</strong>
        <span>{item.caption}</span>
      </figcaption>
    </figure>
  )
}

function Gallery({ items, columns = 4 }) {
  return (
    <div className={styles.gallery} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {items.map((item) => (
        <GalleryItem key={item.id} item={item} />
      ))}
    </div>
  )
}

export default Gallery
