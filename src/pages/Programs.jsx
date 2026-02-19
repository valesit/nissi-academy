const programs = [
  {
    title: 'Little Explorers',
    age: '3–4 years',
    description: 'A gentle introduction to group play, stories, and creativity. We focus on social skills, curiosity, and having fun while learning.',
    image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&q=80',
    imageAlt: 'Young children reading and exploring books together',
  },
  {
    title: 'Growing Stars',
    age: '4–5 years',
    description: 'Building confidence through play, art, and early literacy. Children develop friendships and discover new interests in a supportive setting.',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
    imageAlt: 'Children engaged in creative and learning activities in a classroom',
  },
  {
    title: 'Ready for School',
    age: '5–6 years',
    description: 'Preparing for big school with structured play, early maths and language, and plenty of outdoor time. We help every child feel ready and excited.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    imageAlt: 'Diverse group of children working and playing together',
  },
]

export default function Programs() {
  return (
    <div className="page programs-page">
      <section className="section page-hero">
        <div className="container">
          <h1>Our programs</h1>
          <p className="lead">Age-appropriate, play-based programmes designed to nurture every child’s unique potential.</p>
        </div>
      </section>

      <section className="section programs-list">
        <div className="container">
          {programs.map((program, index) => (
            <article key={program.title} className="program-card">
              <div className="program-image">
                <img src={program.image} alt={program.imageAlt} />
              </div>
              <div className="program-content">
                <span className="program-age">{program.age}</span>
                <h2>{program.title}</h2>
                <p>{program.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <style>{`
        .page { padding-bottom: var(--space-2xl); }
        .section { padding: var(--space-2xl) var(--space-md); }
        .container { max-width: 900px; margin: 0 auto; }
        .page-hero { background: linear-gradient(180deg, var(--color-accent) 0%, var(--color-bg) 100%); }
        .page-hero h1 { color: var(--color-primary-dark); text-align: center; }
        .lead {
          font-size: 1.2rem;
          color: var(--color-text-soft);
          text-align: center;
          max-width: 560px;
          margin: 0 auto;
        }
        .programs-list .container { display: flex; flex-direction: column; gap: var(--space-xl); }
        .program-card {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-lg);
          background: var(--color-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-soft);
          transition: box-shadow 0.2s ease;
        }
        .program-card:hover { box-shadow: var(--shadow-medium); }
        @media (min-width: 640px) {
          .program-card {
            grid-template-columns: 280px 1fr;
          }
        }
        .program-image img {
          width: 100%;
          height: 220px;
          object-fit: cover;
        }
        .program-content { padding: var(--space-lg); }
        .program-age {
          display: inline-block;
          background: var(--color-sky);
          color: var(--color-text);
          font-size: 0.85rem;
          font-weight: 600;
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-sm);
        }
        .program-content h2 { color: var(--color-secondary); margin-bottom: var(--space-sm); }
        .program-content p { margin: 0; color: var(--color-text-soft); }
      `}</style>
    </div>
  )
}
