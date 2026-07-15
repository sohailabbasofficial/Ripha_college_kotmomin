import { Link } from 'react-router-dom'
import {
  FiBookOpen,
  FiCpu,
  FiDollarSign,
  FiFeather,
  FiLayers,
  FiMonitor,
  FiUser,
} from 'react-icons/fi'
import departments from '../data/departments.json'
import PageHero from '../components/PageHero'
import styles from '../css/Departments.module.css'

const iconMap = {
  computer: FiMonitor,
  english: FiFeather,
  it: FiCpu,
  botany: FiLayers,
  chemistry: FiBookOpen,
  zoology: FiLayers,
  commerce: FiDollarSign,
}

const iconClassMap = {
  computer: styles.iconComputer,
  english: styles.iconEnglish,
  it: styles.iconIt,
  botany: styles.iconBotany,
  chemistry: styles.iconChemistry,
  zoology: styles.iconZoology,
  commerce: styles.iconCommerce,
}

function DepartmentCard({ dept }) {
  const Icon = iconMap[dept.icon] || FiBookOpen
  const iconClass = iconClassMap[dept.icon] || styles.iconComputer

  return (
    <article className={styles.deptCard}>
      <div className={styles.cardHead}>
        <div className={`${styles.iconWrap} ${iconClass}`}>
          <Icon />
        </div>
        <span className={styles.facultyCount}>{dept.faculty} Faculty</span>
      </div>
      <h3>{dept.name}</h3>
      <p>{dept.description}</p>
      <p className={styles.head}>
        <FiUser />
        Head: <strong>{dept.head}</strong>
      </p>
      <div className={styles.programTags}>
        {dept.programs.map((program) => (
          <span key={program} className={styles.programTag}>
            {program}
          </span>
        ))}
      </div>
      <div className={styles.cardFooter}>
        <Link to="/faculty" className={styles.viewLink}>
          View Faculty →
        </Link>
      </div>
    </article>
  )
}

function Departments() {
  return (
    <div className="page">
      <PageHero
        title="Departments"
        subtitle="Academic departments delivering teaching, mentoring, and program leadership at Kot Momin campus."
        crumbs={[{ label: 'Departments' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Our Departments</p>
            <h2>Explore academic departments</h2>
            <p>
              Seven specialized departments supporting Intermediate, ADP, and undergraduate learning
              across science, technology, arts, and commerce.
            </p>
          </div>
          <div className={styles.deptGrid}>
            {departments.map((dept) => (
              <DepartmentCard key={dept.id} dept={dept} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Departments
