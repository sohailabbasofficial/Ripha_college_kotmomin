import { useState } from 'react'
import { FiArrowRight, FiCheckCircle, FiClipboard, FiFileText, FiUserCheck } from 'react-icons/fi'
import admissions from '../data/admissions.json'
import PageHero from '../components/PageHero'
import styles from '../css/Admissions.module.css'

function Admissions() {
  const [applied, setApplied] = useState(false)

  const handleApply = () => {
    setApplied(true)
  }

  return (
    <div className="page">
      <PageHero
        title="Admissions"
        subtitle="Admission process, eligibility, documents, and fee structure for Fall 2026."
        crumbs={[{ label: 'Admissions' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.applyBanner}>
            <div>
              <p className="eyebrow" style={{ color: '#9ec5fe' }}>
                Fall 2026 Intake
              </p>
              <h2>Ready to join Riphah Kot Momin?</h2>
              <p>
                Apply for Intermediate, Associate Degree, or Undergraduate programs.
                Our admissions team will guide you through the process.
              </p>
            </div>
            <button type="button" className="btn btn-light" onClick={handleApply}>
              Apply Now <FiArrowRight />
            </button>
          </div>

          {applied ? (
            <p className="form-success" style={{ marginBottom: '2rem' }}>
              Application request received (demo). Visit campus or contact admissions to complete your form.
            </p>
          ) : null}

          <div className="section-header">
            <p className="eyebrow">Admission Process</p>
            <h2>How to apply</h2>
            <p>Follow these five steps to secure your admission for the upcoming session.</p>
          </div>
          <div className={styles.processGrid}>
            {admissions.steps.map((item) => (
              <article key={item.step} className={`card ${styles.processCard}`}>
                <div className={styles.stepBadge}>{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Eligibility</p>
            <h2>Who can apply</h2>
            <p>Program-wise eligibility criteria for applicants at Kot Momin campus.</p>
          </div>
          <div className="grid-3">
            {admissions.eligibility.map((item) => (
              <article key={item.program} className={`card ${styles.eligibilityCard}`}>
                <div className="icon-box">
                  <FiUserCheck />
                </div>
                <h3>{item.program}</h3>
                <ul className="feature-list">
                  {item.criteria.map((rule) => (
                    <li key={rule}>
                      <FiCheckCircle />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <article className="card">
            <div className="icon-box">
              <FiClipboard />
            </div>
            <h3>Required Documents</h3>
            <p className="muted" style={{ marginBottom: '1rem' }}>
              Bring original documents along with attested photocopies for verification.
            </p>
            <ul className="feature-list">
              {admissions.requirements.map((item) => (
                <li key={item}>
                  <FiCheckCircle />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <div className="icon-box">
              <FiFileText />
            </div>
            <h3>Application Deadlines</h3>
            <div className={styles.deadlineList}>
              {admissions.deadlines.map((item) => (
                <div key={item.program} className={styles.deadlineItem}>
                  <strong>{item.program}</strong>
                  <p className="muted">{item.deadline}</p>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '1.25rem' }} onClick={handleApply}>
              Apply Now
            </button>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Fee Structure</p>
            <h2>Program-wise fee details</h2>
            <p>Indicative fee structure for admission and semester charges (dummy data).</p>
          </div>

          <div className={`table-responsive ${styles.tableWrap}`}>
            <table className={styles.feeTable}>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Admission Fee</th>
                  <th>Semester Fee</th>
                  <th>Annual Total (Approx.)</th>
                </tr>
              </thead>
              <tbody>
                {admissions.feeStructure.map((row) => (
                  <tr key={row.program}>
                    <td>{row.program}</td>
                    <td>{row.admissionFee}</td>
                    <td>{row.semesterFee}</td>
                    <td>{row.annualTotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="feature-list" style={{ marginTop: '1.5rem' }}>
            {admissions.feeNotes.map((note) => (
              <li key={note}>
                <FiCheckCircle />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Admissions
