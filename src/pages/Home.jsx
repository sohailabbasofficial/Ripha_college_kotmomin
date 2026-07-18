import { Link } from 'react-router-dom'
import { FaQuoteLeft } from 'react-icons/fa'
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiCoffee,
  FiCpu,
  FiHome,
  FiLayout,
  FiMonitor,
  FiUsers,
} from 'react-icons/fi'
import college from '../data/college.json'
import departments from '../data/departments.json'
import events from '../data/events.json'
import facilities from '../data/facilities.json'
import faculty from '../data/faculty.json'
import images from '../data/images.json'
import gallery from '../data/gallery.json'
import chairmanPhoto from '../assets/chairman.png'
import principalPhoto from '../assets/principal.png'
import shahbazPhoto from '../assets/teacher-shahbaz.png'
import teacher2Photo from '../assets/teacher-2.png'
import teacher3Photo from '../assets/teacher-3.png'

const facultyPhotos = {
  chairman: chairmanPhoto,
  principal: principalPhoto,
  shahbaz: shahbazPhoto,
  teacher2: teacher2Photo,
  teacher3: teacher3Photo,
}
import news from '../data/news.json'
import programsData from '../data/programs.json'
import testimonials from '../data/testimonials.json'
import faq from '../data/faq.json'
import HeroSlider from '../components/HeroSlider'
import StatCounter from '../components/StatCounter'
import FAQ from '../components/FAQ'
import Gallery from '../components/Gallery'
import styles from '../css/Home.module.css'

const facilityIcons = {
  library: FiBookOpen,
  classrooms: FiLayout,
  'computer-labs': FiMonitor,
  'bio-lab': FiCpu,
  cafeteria: FiCoffee,
  sports: FiAward,
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function Home() {
  const info = college.college
  const programPreview = programsData.categories.flatMap((category) =>
    category.programs.map((program) => ({ ...program, category: category.title })),
  ).slice(0, 6)

  return (
    <div className="page">
      <HeroSlider />
      <StatCounter />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Latest News</p>
            <h2>Campus updates & announcements</h2>
            <p>Stay informed about admissions, facilities, scholarships, and student notices.</p>
          </div>
          <div className="grid-2">
            {news.map((item) => (
              <article key={item.id} className={`card ${styles.newsCard}`}>
                <span className="badge">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <p className="muted">{formatDate(item.date)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className={styles.welcomeGrid}>
            <div>
              <p className="eyebrow">Welcome</p>
              <h2 className={styles.welcomeTitle}>
                Welcome to {info.name} {info.campus}
              </h2>
              <p className={styles.welcomeText}>
                We are committed to providing quality education that blends academic excellence
                with strong moral values. Our campus in Kot Momin offers modern facilities,
                dedicated faculty, and a supportive environment for Intermediate and higher
                education students.
              </p>
              <ul className="feature-list">
                {college.highlights.map((item) => (
                  <li key={item.title}>
                    <FiAward />
                    <span>
                      <strong>{item.title}:</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className={styles.actions} style={{ marginTop: '1.5rem' }}>
                <Link to="/about" className="btn btn-primary">
                  Learn More <FiArrowRight />
                </Link>
                <Link to="/principal-message" className="btn btn-outline">
                  Principal Message
                </Link>
              </div>
            </div>
            <aside className={styles.welcomePanel}>
              <div className={styles.welcomeIcon}>
                <FiHome />
              </div>
              <h3>Established {info.established}</h3>
              <p>
                A student-centered campus focused on character, competence, and community
                impact across the region.
              </p>
              <div className={styles.welcomeActions}>
                <Link to="/admissions" className="btn btn-light">
                  Quick Admission
                </Link>
                <a href={`tel:${info.phone.replace(/\s+/g, '')}`} className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
                  Call Campus
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionTop}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Facilities</p>
              <h2>Spaces that support every student</h2>
            </div>
            <Link to="/campus-tour" className="btn btn-outline">
              Campus Tour
            </Link>
          </div>
          <div className={styles.facilityPreview}>
            {facilities.map((facility) => {
              const Icon = facilityIcons[facility.id] || FiBookOpen
              return (
                <Link key={facility.id} to={`/${facility.id}`} className={`card ${styles.facilityCard}`}>
                  <img src={facility.image} alt={facility.title} className={styles.facilityPhoto} loading="lazy" />
                  <div className={styles.facilityBody}>
                    <div className="icon-box">
                      <Icon />
                    </div>
                    <h3>{facility.title}</h3>
                    <p>{facility.summary}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className={styles.sectionTop}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Programs</p>
              <h2>Academic programs at a glance</h2>
            </div>
            <Link to="/programs" className="btn btn-outline">
              All Programs
            </Link>
          </div>
          <div className="grid-3">
            {programPreview.map((program) => (
              <article key={program.id} className="card">
                <span className="badge">{program.category}</span>
                <h3 style={{ marginTop: '0.85rem' }}>{program.name}</h3>
                <p>{program.description}</p>
                <div className={styles.metaRow}>
                  <span className="badge">{program.duration}</span>
                  <span className="badge">{program.stream}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionTop}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Departments</p>
              <h2>Academic departments</h2>
            </div>
            <Link to="/departments" className="btn btn-outline">
              View Departments
            </Link>
          </div>
          <div className="grid-3">
            {departments.slice(0, 6).map((dept) => (
              <article key={dept.id} className="card">
                <div className="icon-box">
                  <FiUsers />
                </div>
                <h3>{dept.name}</h3>
                <p>{dept.description}</p>
                <p className="muted" style={{ marginTop: '0.75rem' }}>
                  Head: {dept.head}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className={styles.sectionTop}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Events</p>
              <h2>Upcoming campus events</h2>
            </div>
            <Link to="/events" className="btn btn-outline">
              All Events
            </Link>
          </div>
          <div className="grid-3">
            {events.slice(0, 3).map((event) => (
              <article key={event.id} className="card">
                <span className="badge">{event.category}</span>
                <h3 style={{ marginTop: '0.85rem' }}>{event.title}</h3>
                <p>{event.description}</p>
                <p className="muted" style={{ marginTop: '0.75rem' }}>
                  {formatDate(event.date)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionTop}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Faculty</p>
              <h2>Meet our educators</h2>
              <p className="muted" style={{ marginTop: '0.4rem' }}>
                Experienced mentors guiding students toward academic excellence.
              </p>
            </div>
            <Link to="/faculty" className="btn btn-outline">
              All Faculty
            </Link>
          </div>
          <div className={styles.facultyPreview}>
            {[
              faculty.find((m) => m.id === 'chairman'),
              faculty.find((m) => m.id === 'principal'),
              faculty.find((m) => m.id === 'male-1'),
              faculty.find((m) => m.id === 'male-2'),
            ]
              .filter(Boolean)
              .map((member) => {
                const photo =
                  (member.photo && facultyPhotos[member.photo]) ||
                  (member.gender === 'female' ? images.faculty.female : images.faculty.male)

                return (
                  <article key={member.id} className={styles.eduCard}>
                    <div className={styles.eduHeader} />
                    <div className={styles.eduAvatarWrap}>
                      <img
                        src={photo}
                        alt={member.name}
                        className={styles.eduAvatar}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            member.gender === 'female'
                              ? images.faculty.female
                              : images.faculty.male
                        }}
                      />
                    </div>
                    <div className={styles.eduBody}>
                      <span className={styles.eduRole}>{member.designation}</span>
                      <h3>{member.name}</h3>
                      <p className={styles.eduDept}>{member.department}</p>
                      <p className={styles.eduQual}>{member.qualification}</p>
                      <Link to="/faculty" className={styles.eduLink}>
                        View Profile →
                      </Link>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Gallery</p>
            <h2>Life at Kot Momin campus</h2>
            <p>A visual glimpse of academics, facilities, and student life.</p>
          </div>
          <Gallery items={gallery} columns={3} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Testimonials</p>
            <h2>What our community says</h2>
            <p>Voices from students and graduates of Riphah Kot Momin.</p>
          </div>
          <div className="grid-3">
            {testimonials.map((item) => (
              <article key={item.id} className={`card ${styles.testimonial}`}>
                <FaQuoteLeft className={styles.quoteIcon} />
                <p>{item.quote}</p>
                <div className={styles.testimonialAuthor}>
                  <strong>{item.name}</strong>
                  <span className="muted">{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <FAQ items={faq} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.ctaBand}>
            <div>
              <h2>Ready to begin your journey?</h2>
              <p>
                Apply for Fall 2026, call admissions, or message us on WhatsApp for quick guidance.
              </p>
            </div>
            <div className={styles.actions}>
              <Link to="/admissions" className="btn btn-light">
                Quick Admission
              </Link>
              <a href={`tel:${info.phone.replace(/\s+/g, '')}`} className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
                Call Now
              </a>
              <Link to="/contact" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
