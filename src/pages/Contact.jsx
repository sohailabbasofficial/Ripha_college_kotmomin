import { useState } from 'react'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import images from '../data/images.json'
import college from '../data/college.json'
import PageHero from '../components/PageHero'
import styles from '../css/Contact.module.css'

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const info = college.college
  const phoneHref = `tel:${info.phone.replace(/\s+/g, '')}`
  const whatsappHref = `https://wa.me/${info.whatsapp}?text=${encodeURIComponent('Assalam-o-Alaikum! I need campus information.')}`

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.target.reset()
  }

  return (
    <div className="page">
      <PageHero title="Contact Us" subtitle="Get in touch with admissions, administration, and campus support." crumbs={[{ label: 'Contact Us' }]} />
      <section className="section">
        <div className="container">
          <div className={styles.mapBox}>
            <img src={images.map} alt="Campus location map" className={styles.mapImage} loading="lazy" />
            <div className={styles.mapInner}>
              <FiMapPin size={28} />
              <strong>Campus Location</strong>
              <p>{info.address}</p>
              <span>Kot Momin, Sargodha, Punjab</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className={`container ${styles.grid}`}>
          <article className="card card-animate">
            <h3>Contact Information</h3>
            <ul className={styles.infoList}>
              <li><FiMapPin /><div><strong>Address</strong><span>{info.address}</span></div></li>
              <li><FiPhone /><div><strong>Phone</strong><a href={phoneHref}>{info.phone}</a></div></li>
              <li><FiMail /><div><strong>Email</strong><a href={`mailto:${info.email}`}>{info.email}</a></div></li>
            </ul>
            <div className={styles.actions}>
              <a href={whatsappHref} className={`btn btn-primary ${styles.whatsappBtn}`} target="_blank" rel="noreferrer">
                <FaWhatsapp /> WhatsApp
              </a>
              <a href={phoneHref} className="btn btn-outline">Call Now</a>
            </div>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
              <a href={whatsappHref} aria-label="WhatsApp" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            </div>
          </article>
          <article className="card card-animate">
            <h3>Contact Form</h3>
            <p className="muted" style={{ marginBottom: '1rem' }}>Frontend demo — messages are not stored on a server.</p>
            <form className="form" onSubmit={handleSubmit}>
              <label>Full Name<input type="text" name="name" required placeholder="Your name" /></label>
              <label>Email<input type="email" name="email" required placeholder="you@example.com" /></label>
              <label>Phone<input type="tel" name="phone" placeholder="+92 300 0000000" /></label>
              <label>Subject
                <select name="subject" defaultValue="Admissions">
                  <option>Admissions</option><option>Academics</option><option>General</option>
                </select>
              </label>
              <label>Message<textarea name="message" required placeholder="How can we help?" /></label>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
            {submitted ? <p className="form-success">Thank you! Your message has been recorded in this demo.</p> : null}
          </article>
        </div>
      </section>
    </div>
  )
}

export default Contact
