import campusTour from '../data/campusTour.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/CampusTour.module.css'

function CampusTour() {
  return (
    <div className="page">
      <PageHero title="Campus Tour" subtitle={campusTour.intro} crumbs={[{ label: 'Campus Tour' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Gallery</p><h2>Campus Gallery</h2></div>
          <Gallery items={campusTour.gallery} columns={4} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Tour Stops</p><h2>Explore our campus</h2></div>
          <div className={styles.stops}>
            {campusTour.stops.map((stop, index) => (
              <article key={stop.id} className={`${styles.stop} card-animate`}>
                <div className={styles.number}>{index + 1}</div>
                <div>
                  <h3>{stop.title}</h3>
                  <p>{stop.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CampusTour
