import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiFlag,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi'
import about from '../data/about.json'
import college from '../data/college.json'
import PageHero from '../components/PageHero'
import styles from '../css/About.module.css'

function About() {
  const info = college.college

  return (
    <div className="page">
      <PageHero
        title="About Us"
        subtitle="History, vision, mission, and institutional profile of Riphah International College & University Kot Momin."
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">History</p>
            <h2>{about.history.title}</h2>
            <p>{about.history.intro}</p>
          </div>
          <div className={styles.timeline}>
            {about.history.timeline.map((item) => (
              <article key={item.year} className={`card ${styles.timelineItem}`}>
                <span className={styles.year}>{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-2">
          <article className="card">
            <div className="icon-box">
              <FiFlag />
            </div>
            <h3>Vision</h3>
            <p>{about.vision}</p>
          </article>
          <article className="card">
            <div className="icon-box">
              <FiTarget />
            </div>
            <h3>Mission</h3>
            <p>{about.mission}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Objectives</p>
            <h2>Institutional objectives</h2>
            <p>
              Clear goals that guide teaching, student development, and campus improvement at{' '}
              {info.campus}.
            </p>
          </div>
          <div className="grid-2">
            {about.objectives.map((item, index) => (
              <article key={item} className={`card ${styles.objectiveCard}`}>
                <span className={styles.objNumber}>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-2">
          <article className="card">
            <div className="icon-box">
              <FiBookOpen />
            </div>
            <h3>{about.collegeIntroduction.title}</h3>
            <p>{about.collegeIntroduction.text}</p>
            <ul className="feature-list">
              {about.collegeIntroduction.points.map((point) => (
                <li key={point}>
                  <FiCheckCircle />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <div className="icon-box">
              <FiTrendingUp />
            </div>
            <h3>{about.universityIntroduction.title}</h3>
            <p>{about.universityIntroduction.text}</p>
            <ul className="feature-list">
              {about.universityIntroduction.points.map((point) => (
                <li key={point}>
                  <FiCheckCircle />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Achievements</p>
            <h2>Milestones that define our progress</h2>
            <p>Academic growth, campus development, and community trust at Kot Momin campus.</p>
          </div>
          <div className="grid-3">
            {about.achievements.map((item) => (
              <article key={item.title} className="card">
                <div className="icon-box">
                  <FiAward />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
