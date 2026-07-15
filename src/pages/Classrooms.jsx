import { FiCheckCircle, FiLayout, FiMonitor, FiSun } from 'react-icons/fi'
import classrooms from '../data/classrooms.json'
import Gallery from '../components/Gallery'
import PageHero from '../components/PageHero'

function Classrooms() {
  const sections = [
    { title: 'Smart Classroom', items: classrooms.smartClassroom, icon: FiLayout },
    { title: 'Projector', items: classrooms.projector, icon: FiMonitor },
    { title: 'LED', items: classrooms.led, icon: FiSun },
    { title: 'Modern Furniture', items: classrooms.furniture, icon: FiLayout },
  ]

  return (
    <div className="page">
      <PageHero title="Smart Classrooms" subtitle={classrooms.intro} crumbs={[{ label: 'Classrooms' }]} />
      <section className="section">
        <div className="container">
          <div className="section-header"><p className="eyebrow">Gallery</p><h2>Classroom Images</h2></div>
          <Gallery items={classrooms.images} columns={2} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container grid-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <article key={section.title} className="card card-animate">
                <div className="icon-box"><Icon /></div>
                <h3>{section.title}</h3>
                <ul className="feature-list">{section.items.map((i) => <li key={i}><FiCheckCircle /><span>{i}</span></li>)}</ul>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Classrooms
