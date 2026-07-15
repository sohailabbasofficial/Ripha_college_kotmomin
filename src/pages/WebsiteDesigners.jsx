import { FiAward, FiCode, FiUsers } from 'react-icons/fi'
import designers from '../data/designers.json'
import PageHero from '../components/PageHero'
import styles from '../css/Designers.module.css'

function WebsiteDesigners() {
  const { projectTitle, designedBy, groupLeader, members, certificate } = designers

  return (
    <div className="page">
      <PageHero
        title="Website Designers"
        subtitle="Premium project team section — ADP IT Management website development group."
        crumbs={[{ label: 'Website Designers' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.heroCard}>
            <div className={styles.illustration}>
              <FiCode />
            </div>
            <div>
              <p className="eyebrow">{designedBy}</p>
              <h2>{projectTitle}</h2>
              <p className={styles.projectMeta}>Professional university website — React.js + JSX</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Team</p>
            <h2>Development Group</h2>
          </div>
          <div className={styles.teamGrid}>
            <article className={`${styles.leaderCard} card-animate`}>
              <div className={styles.avatar}><FiAward /></div>
              <span className={styles.roleBadge}>Group Leader</span>
              <h3>{groupLeader.name}</h3>
              <p>{groupLeader.role}</p>
              <span className={styles.classTag}>Class: {groupLeader.class}</span>
            </article>
            {members.map((member) => (
              <article key={member.name} className={`${styles.memberCard} card-animate`}>
                <div className={styles.avatar}><FiUsers /></div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <span className={styles.classTag}>Group Member</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.certificate}>
            <div className={styles.certBorder}>
              <p className={styles.certEyebrow}>Certificate Style Section</p>
              <h2>{certificate.title}</h2>
              <p>{certificate.subtitle}</p>
              <strong>{certificate.institution}</strong>
              <div className={styles.certNames}>
                <span>Leader: {groupLeader.name}</span>
                {members.map((m) => <span key={m.name}>Member: {m.name}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WebsiteDesigners
