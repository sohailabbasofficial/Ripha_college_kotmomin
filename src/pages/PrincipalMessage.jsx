import principalPhoto from '../assets/principal.png'
import principal from '../data/principal.json'
import PageHero from '../components/PageHero'
import styles from '../css/Pages.module.css'

function PrincipalMessage() {
  const { principal: person, message } = principal

  return (
    <div className="page">
      <PageHero
        title="Principal Message"
        subtitle="A welcome note from the Principal of Riphah International College & University Kot Momin."
        crumbs={[{ label: 'Principal Message' }]}
      />

      <section className="section">
        <div className="container">
          <article className={`card ${styles.profileCard}`}>
            <div className={styles.avatar}>
              <img
                src={principalPhoto}
                alt={person.name}
                className={styles.principalLogo}
              />
            </div>
            <div>
              <p className="eyebrow">From the Principal&apos;s Desk</p>
              <div className={styles.messageBody}>{message}</div>
              <div className={styles.signature}>
                <strong>{person.name}</strong>
                <span className="muted">
                  {person.title} · {person.qualification}
                </span>
                <p className="muted" style={{ marginTop: '0.35rem' }}>
                  {person.experience}
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default PrincipalMessage
