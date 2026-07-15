import { FiCheckCircle } from 'react-icons/fi'
import facilities from '../data/facilities.json'
import PageHero from './PageHero'

function FacilityPage({ facilityId, icon: Icon }) {
  const facility = facilities.find((item) => item.id === facilityId)

  if (!facility) {
    return (
      <div className="page">
        <PageHero title="Facility Not Found" subtitle="Please select a facility from the navigation." />
      </div>
    )
  }

  return (
    <div className="page">
      <PageHero
        title={facility.title}
        subtitle={facility.summary}
        crumbs={[{ label: facility.title }]}
      />

      <section className="section">
        <div className="container grid-2">
          <article className="card">
            <div className="icon-box">{Icon ? <Icon /> : null}</div>
            <h3>About the Facility</h3>
            <p>{facility.summary}</p>
            <p className="muted" style={{ marginTop: '0.85rem' }}>
              Available for enrolled students during campus hours, with scheduled access for
              practical classes and supervised use where required.
            </p>
          </article>

          <article className="card">
            <h3>Key Features</h3>
            <ul className="feature-list">
              {facility.features.map((feature) => (
                <li key={feature}>
                  <FiCheckCircle />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}

export default FacilityPage
