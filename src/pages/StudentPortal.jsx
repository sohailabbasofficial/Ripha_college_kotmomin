import { useState } from 'react'
import { FiDownload, FiLock } from 'react-icons/fi'
import portal from '../data/portal.json'
import PageHero from '../components/PageHero'
import styles from '../css/Pages.module.css'

function StudentPortal() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page">
      <PageHero
        title="Student Portal"
        subtitle="Access announcements, academic reminders, and quick links for enrolled students."
        crumbs={[{ label: 'Student Portal' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.portalNote}>{portal.note}</div>

          <div className="grid-2">
            <article className={`card ${styles.loginCard}`}>
              <div className="icon-box">
                <FiLock />
              </div>
              <h3>Student Login (Demo)</h3>
              <p className="muted" style={{ marginBottom: '1rem' }}>
                Use any dummy credentials to preview the form interaction.
              </p>
              <form className="form" onSubmit={handleSubmit}>
                <label>
                  Student ID
                  <input type="text" name="studentId" placeholder="e.g. RICU-2026-001" required />
                </label>
                <label>
                  Password
                  <input type="password" name="password" placeholder="Enter password" required />
                </label>
                <button type="submit" className="btn btn-primary">
                  Sign In
                </button>
              </form>
              {submitted ? (
                <p className="form-success">Demo login received. Connect a real backend to enable authentication.</p>
              ) : null}
            </article>

            <div>
              <article className="card" style={{ marginBottom: '1.25rem' }}>
                <h3>Announcements</h3>
                <div className="feature-list" style={{ marginTop: '1rem' }}>
                  {portal.announcements.map((item) => (
                    <div key={item.id}>
                      <strong>{item.title}</strong>
                      <p className="muted">{item.body}</p>
                      <p className="muted" style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                        {new Date(item.date).toLocaleDateString('en-PK')}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="card">
                <h3>Quick Links</h3>
                <div className="feature-list" style={{ marginTop: '1rem' }}>
                  {portal.quickLinks.map((link) => (
                    <a key={link.label} href={link.href} className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
                      <FiDownload /> {link.label}
                    </a>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default StudentPortal
