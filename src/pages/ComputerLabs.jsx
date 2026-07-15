import { FiCheckCircle, FiCpu, FiGlobe, FiMonitor } from 'react-icons/fi'
import computerLab from '../data/computerLab.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'
import styles from '../css/Facility.module.css'

function ComputerLabs() {
  return (
    <div className="page">
      <PageHero title="Computer Lab" subtitle={computerLab.intro} crumbs={[{ label: 'Computer Labs' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Modern Lab</p><h2>Computer Lab Gallery</h2></div>
          <Gallery items={computerLab.images} columns={2} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container grid-3">
          <article className="card card-animate">
            <div className="icon-box"><FiMonitor /></div>
            <h3>Systems</h3>
            <ul className="feature-list">{computerLab.systems.map((i) => <li key={i}><FiCheckCircle /><span>{i}</span></li>)}</ul>
          </article>
          <article className="card card-animate">
            <div className="icon-box"><FiGlobe /></div>
            <h3>Internet</h3>
            <ul className="feature-list">{computerLab.internet.map((i) => <li key={i}><FiCheckCircle /><span>{i}</span></li>)}</ul>
          </article>
          <article className="card card-animate">
            <div className="icon-box"><FiCpu /></div>
            <h3>Programming Environment</h3>
            <ul className="feature-list">{computerLab.programming.map((i) => <li key={i}><FiCheckCircle /><span>{i}</span></li>)}</ul>
          </article>
        </div>
      </section>
    </div>
  )
}

export default ComputerLabs
