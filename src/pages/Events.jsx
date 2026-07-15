import events from '../data/events.json'
import PageHero from '../components/PageHero'
import styles from '../css/Events.module.css'

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-PK', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function Events() {
  return (
    <div className="page">
      <PageHero
        title="Events"
        subtitle="Campus celebrations, sports, culture, and academic milestones throughout the year."
        crumbs={[{ label: 'Events' }]}
      />
      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {events.map((event, index) => (
              <article
                key={event.id}
                className={`${styles.card} card-animate`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className={styles.banner}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className={styles.bannerImg}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=80'
                    }}
                  />
                  <span className={styles.category}>{event.category}</span>
                </div>
                <div className={styles.body}>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <time className={styles.date}>{formatDate(event.date)}</time>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Events
