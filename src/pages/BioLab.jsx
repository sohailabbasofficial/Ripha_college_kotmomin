import { FiActivity, FiCheckCircle } from 'react-icons/fi'
import bioLab from '../data/bioLab.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/Facility.module.css'

function BioLab() {
  return (
    <div className="page">
      <PageHero title="Biology Lab" subtitle={bioLab.intro} crumbs={[{ label: 'Bio Lab' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Gallery</p><h2>Lab Images</h2></div>
          <Gallery items={bioLab.images} columns={3} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container grid-2">
          <article className="card card-animate">
            <div className="icon-box"><FiActivity /></div>
            <h3>Equipment</h3>
            <div className={styles.featureGrid}>
              {bioLab.equipment.map((item) => (
                <div key={item} className={styles.featureItem}><FiCheckCircle /><span>{item}</span></div>
              ))}
            </div>
          </article>
          <article className="card card-animate">
            <h3>Practical Work</h3>
            <ul className="feature-list" style={{ marginTop: '1rem' }}>
              {bioLab.practicalWork.map((item) => (
                <li key={item}><FiCheckCircle /><span>{item}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}

export default BioLab
