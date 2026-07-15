import { Link } from 'react-router-dom'
import {
  FiBookOpen,
  FiClock,
  FiCpu,
  FiFeather,
  FiLayers,
  FiMonitor,
} from 'react-icons/fi'
import programsData from '../data/programs.json'
import PageHero from '../components/PageHero'
import styles from '../css/Programs.module.css'

const iconMap = {
  science: FiLayers,
  arts: FiBookOpen,
  computer: FiMonitor,
  it: FiCpu,
  diploma: FiCpu,
  english: FiFeather,
}

const iconClassMap = {
  science: styles.iconScience,
  arts: styles.iconArts,
  computer: styles.iconComputer,
  it: styles.iconIt,
  diploma: styles.iconDiploma,
  english: styles.iconEnglish,
}

function ProgramCard({ program }) {
  const Icon = iconMap[program.icon] || FiBookOpen
  const iconClass = iconClassMap[program.icon] || styles.iconScience

  return (
    <article className={styles.programCard}>
      <div className={styles.cardTop}>
        <div className={`${styles.iconWrap} ${iconClass}`}>
          <Icon />
        </div>
        <span className={styles.duration}>
          <FiClock style={{ marginRight: '0.25rem', verticalAlign: '-2px' }} />
          {program.duration}
        </span>
      </div>
      <h3>{program.name}</h3>
      <span className={styles.fullName}>{program.fullName}</span>
      <p>{program.description}</p>
      <span className={styles.stream}>{program.stream}</span>
      <div className={styles.cardFooter}>
        <span className="muted" style={{ fontSize: '0.85rem' }}>
          Kot Momin Campus
        </span>
        <Link to="/admissions" className={styles.learnMore}>
          Apply Now →
        </Link>
      </div>
    </article>
  )
}

function Programs() {
  return (
    <div className="page">
      <PageHero
        title="Academic Programs"
        subtitle="Intermediate and ADP programs offered at Riphah International College & University Kot Momin."
        crumbs={[{ label: 'Academic Programs' }]}
      />

      <section className="section">
        <div className="container">
          {programsData.categories.map((category) => (
            <div key={category.id} className={styles.sectionBlock}>
              <div className={styles.categoryHeader}>
                <p className="eyebrow">{category.title}</p>
                <h2>{category.title}</h2>
                <p>{category.subtitle}</p>
              </div>
              <div className={styles.programGrid}>
                {category.programs.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Programs
