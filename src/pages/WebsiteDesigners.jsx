import { Link } from 'react-router-dom'
import { FaLaptopCode } from 'react-icons/fa'
import { FiAward, FiCheckCircle, FiCode, FiLayers, FiStar, FiUsers } from 'react-icons/fi'
import designers from '../data/designers.json'
import logo from '../assets/logo.png'
import PageHero from '../components/PageHero'
import styles from '../css/Designers.module.css'

function WebsiteDesigners() {
  const { projectTitle, projectType, designedBy, tech, groupLeader, members, credits, certificate } =
    designers

  return (
    <div className="page">
      <PageHero
        title="Website Designers"
        subtitle="Meet the ADP IT Management team behind this college website."
        crumbs={[{ label: 'Website Designers' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.introBanner}>
            <div className={styles.introLeft}>
              <p className={styles.kicker}>{designedBy}</p>
              <h2>{projectTitle}</h2>
              <p className={styles.projectType}>{projectType}</p>
              <p className={styles.techLine}>{tech}</p>
              <div className={styles.introChips}>
                <span><FiCode /> React.js</span>
                <span><FiLayers /> Modern UI</span>
                <span><FiUsers /> Team Project</span>
              </div>
            </div>
            <div className={styles.introArt} aria-hidden="true">
              <img src={logo} alt="" className={styles.logoArt} />
              <div className={styles.artIcon}>
                <FaLaptopCode />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Group Leader</p>
            <h2>Leading the project</h2>
            <p>Project direction, planning, and team coordination.</p>
          </div>

          <article className={styles.leaderSpotlight}>
            <div className={styles.leaderGlow} />
            <div className={styles.leaderAvatar}>
              <span>{groupLeader.initials}</span>
              <FiAward className={styles.leaderBadgeIcon} />
            </div>
            <div className={styles.leaderInfo}>
              <span className={styles.leaderTag}>Group Leader</span>
              <h3>{groupLeader.name}</h3>
              <p className={styles.leaderClass}>Class: {groupLeader.class}</p>
              <p className={styles.leaderFocus}>{groupLeader.focus}</p>
              <div className={styles.leaderMeta}>
                <span><FiStar /> Project Lead</span>
                <span><FiCode /> ADP IT Management</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Group Members</p>
            <h2>Our development team</h2>
            <p>Dedicated members who supported design and frontend development.</p>
          </div>

          <div className={styles.membersRow}>
            {members.map((member, index) => (
              <article
                key={member.name}
                className={styles.memberCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.memberTop}>
                  <div className={styles.memberAvatar}>{member.initials}</div>
                  <span className={styles.memberBadge}>{member.role}</span>
                </div>
                <h3>{member.name}</h3>
                <p>{member.focus}</p>
                <div className={styles.memberFooter}>
                  <FiUsers />
                  <span>ADP IT Management</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className={styles.creditsGrid}>
            <div>
              <p className="eyebrow">Project Scope</p>
              <h2>What this team delivered</h2>
              <p className="muted" style={{ marginTop: '0.5rem' }}>
                A complete, responsive college website showcasing academics, admissions, and campus life.
              </p>
            </div>
            <ul className={styles.creditList}>
              {credits.map((item) => (
                <li key={item}>
                  <FiCheckCircle />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.certificate}>
            <div className={styles.certBorder}>
              <img src={logo} alt="Riphah logo" className={styles.certLogo} />
              <p className={styles.certEyebrow}>{certificate.title}</p>
              <h2>Website Design Team</h2>
              <p>{certificate.subtitle}</p>
              <strong>{certificate.institution}</strong>
              <p className={styles.certProgram}>{certificate.program}</p>

              <div className={styles.certTeam}>
                <div className={styles.certPerson}>
                  <span className={styles.certRole}>Group Leader</span>
                  <strong>{groupLeader.name}</strong>
                </div>
                {members.map((m) => (
                  <div key={m.name} className={styles.certPerson}>
                    <span className={styles.certRole}>Group Member</span>
                    <strong>{m.name}</strong>
                  </div>
                ))}
              </div>

              <div className={styles.certFooter}>
                <span>Presented with dedication and teamwork</span>
              </div>
            </div>
          </div>

          <div className={styles.bottomCta}>
            <p>Explore the full campus website designed by this team.</p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WebsiteDesigners
