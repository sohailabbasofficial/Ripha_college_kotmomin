import { FiMail } from 'react-icons/fi'
import images from '../data/images.json'
import faculty from '../data/faculty.json'
import PageHero from '../components/PageHero'
import styles from '../css/Faculty.module.css'

const sections = [
  {
    id: 'principal',
    title: 'Principal',
    subtitle: 'Academic leadership guiding the campus vision and standards.',
    layout: 'leadership',
  },
  {
    id: 'vice-principal',
    title: 'Vice Principal',
    subtitle: 'Supporting administration, discipline, and academic coordination.',
    layout: 'leadership',
  },
  {
    id: 'male-teachers',
    title: 'Male Teachers',
    subtitle: 'Dedicated male faculty members across academic departments.',
    layout: 'grid',
  },
  {
    id: 'female-teachers',
    title: 'Female Teachers',
    subtitle: 'Experienced female educators delivering quality instruction.',
    layout: 'grid',
  },
]

function FacultyCard({ member, leadership = false }) {
  const photo = member.gender === 'female' ? images.faculty.female : images.faculty.male

  return (
    <article className={`${styles.facultyCard} ${leadership ? styles.leadership : ''}`}>
      <div className={styles.photoWrap}>
        <img src={photo} alt={`${member.name} portrait`} className={styles.photo} loading="lazy" />
      </div>
      <div className={styles.cardBody}>
        <span className={styles.roleBadge}>{member.designation}</span>
        <h3>{member.name}</h3>
        <p className={styles.designation}>{member.department} Department</p>
        <p className={styles.qualification}>
          <strong>Qualification:</strong> {member.qualification}
        </p>
        <div className={styles.meta}>
          <span className={styles.deptTag}>{member.department}</span>
        </div>
        <p className={styles.email}>
          <FiMail />
          {member.email}
        </p>
      </div>
    </article>
  )
}

function Faculty() {
  return (
    <div className="page">
      <PageHero
        title="Faculty Members"
        subtitle="Meet the Principal, Vice Principal, and teaching faculty at Kot Momin campus."
        crumbs={[{ label: 'Faculty Members' }]}
      />

      <section className="section">
        <div className="container">
          {sections.map((section) => {
            const members = faculty.filter((member) => member.category === section.id)
            if (!members.length) return null

            const gridClass =
              section.layout === 'leadership' ? styles.leadershipGrid : styles.facultyGrid

            return (
              <div key={section.id} className={styles.sectionBlock}>
                <div className={styles.categoryHeader}>
                  <p className="eyebrow">{section.title}</p>
                  <h2>{section.title}</h2>
                  <p>{section.subtitle}</p>
                </div>
                <div className={gridClass}>
                  {members.map((member) => (
                    <FacultyCard
                      key={member.id}
                      member={member}
                      leadership={section.layout === 'leadership'}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Faculty
