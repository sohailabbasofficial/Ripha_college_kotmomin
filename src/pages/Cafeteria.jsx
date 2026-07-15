import { FiCheckCircle, FiCoffee } from 'react-icons/fi'
import cafeteria from '../data/cafeteria.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/Facility.module.css'

function Cafeteria() {
  return (
    <div className="page">
      <PageHero title="Cafeteria" subtitle={cafeteria.intro} crumbs={[{ label: 'Cafeteria' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Gallery</p><h2>Food Images</h2></div>
          <Gallery items={cafeteria.images} columns={3} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container grid-2">
          <article className="card card-animate">
            <div className="icon-box"><FiCoffee /></div>
            <h3>Menu Cards</h3>
            <table className={styles.menuTable}>
              <thead><tr><th>Item</th><th>Price</th></tr></thead>
              <tbody>
                {cafeteria.menu.map((row) => (
                  <tr key={row.item}><td>{row.item}</td><td>{row.price}</td></tr>
                ))}
              </tbody>
            </table>
          </article>
          <article className="card card-animate">
            <h3>Dining Area</h3>
            <ul className="feature-list" style={{ marginTop: '1rem' }}>
              {cafeteria.diningArea.map((i) => <li key={i}><FiCheckCircle /><span>{i}</span></li>)}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Cafeteria
