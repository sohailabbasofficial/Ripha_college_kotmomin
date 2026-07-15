import { FiAward, FiTarget, FiUsers, FiZap } from 'react-icons/fi'
import sports from '../data/sports.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/Facility.module.css'

const icons = { cricket: FiTarget, football: FiAward, volleyball: FiUsers, badminton: FiZap, indoor: FiUsers }

function Sports() {
  return (
    <div className="page">
      <PageHero title="Sports" subtitle={sports.intro} crumbs={[{ label: 'Sports' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Activities</p><h2>Sports Facilities</h2></div>
          <div className={styles.sportGrid}>
            {sports.sports.map((sport) => {
              const Icon = icons[sport.icon] || FiAward
              return (
                <article key={sport.id} className={`${styles.sportCard} card-animate`}>
                  <img src={sport.image} alt={sport.name} className={styles.sportPhoto} loading="lazy" />
                  <div className={styles.sportBody}>
                    <div className={styles.sportIcon}><Icon /></div>
                    <h3>{sport.name}</h3>
                    <p>{sport.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Gallery</p><h2>Sports Gallery</h2></div>
          <Gallery items={sports.gallery} columns={4} />
        </div>
      </section>
    </div>
  )
}

export default Sports
