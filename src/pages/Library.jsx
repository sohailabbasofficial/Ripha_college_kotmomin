import { FiBook, FiBookOpen, FiCheckCircle, FiMonitor, FiUsers } from 'react-icons/fi'
import library from '../data/library.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/Library.module.css'

function Library() {
  return (
    <div className="page">
      <PageHero
        title="Central Library"
        subtitle={library.intro}
        crumbs={[{ label: 'Library' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Gallery</p>
            <h2>Library Images</h2>
            <p>A glimpse of our library halls, collections, and study spaces.</p>
          </div>
          <Gallery items={library.images} columns={4} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Collections</p>
            <h2>{library.books.title}</h2>
            <p>{library.books.description}</p>
          </div>
          <div className={styles.statsRow}>
            {library.books.stats.map((stat) => (
              <div key={stat.label} className={styles.statBox}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.categoryTags}>
            {library.books.categories.map((category) => (
              <span key={category} className={styles.categoryTag}>
                <FiBook style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.splitSection}>
            <article className={`card ${styles.featureCard}`}>
              <div className="icon-box">
                <FiBookOpen />
              </div>
              <h3>{library.readingArea.title}</h3>
              <p>{library.readingArea.description}</p>
              <ul className="feature-list" style={{ marginTop: '1rem' }}>
                {library.readingArea.features.map((item) => (
                  <li key={item}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className={`card ${styles.featureCard}`}>
              <div className="icon-box">
                <FiMonitor />
              </div>
              <h3>{library.digitalLibrary.title}</h3>
              <p>{library.digitalLibrary.description}</p>
              <ul className="feature-list" style={{ marginTop: '1rem' }}>
                {library.digitalLibrary.features.map((item) => (
                  <li key={item}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.resourceList}>
                {library.digitalLibrary.resources.map((resource) => (
                  <div key={resource} className={styles.resourceItem}>
                    {resource}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Services</p>
            <h2>Library Facilities</h2>
            <p>Support services available to all enrolled students at Kot Momin campus.</p>
          </div>
          <div className={styles.facilityGrid}>
            {library.facilities.map((item) => (
              <div key={item} className={styles.facilityItem}>
                <FiUsers />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Library
