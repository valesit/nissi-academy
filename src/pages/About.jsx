const missionImage = 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80'
const spaceImage = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80'
const values = [
  'Play-based learning that sparks curiosity',
  'Kindness and respect for every child',
  'Diversity and inclusion at the heart of what we do',
  'Partnership with families and community',
]

export default function About() {
  return (
    <div className="page about-page">
      <section className="section page-hero">
        <div className="container">
          <h1>About Nissi Academy</h1>
          <p className="lead">We’re a kindergarten built for South African families—where every child is welcomed, valued, and encouraged to shine.</p>
        </div>
      </section>

      <section className="section mission">
        <div className="container two-col">
          <div className="col-image">
            <img
              src={missionImage}
              alt="Children in a bright, colourful classroom engaged in learning activities"
            />
          </div>
          <div className="col-text">
            <h2>Our mission</h2>
            <p>
              Nissi Academy exists to give young children a joyful start. We combine play, creativity, and care so that every child feels safe to explore, make friends, and develop a lifelong love of learning.
            </p>
            <p>
              We believe that the early years shape who we become. That’s why we focus on the whole child—emotional, social, and cognitive growth—in a warm, inclusive environment.
            </p>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container">
          <h2>What we stand for</h2>
          <ul className="values-list">
            {values.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section our-space">
        <div className="container two-col reverse">
          <div className="col-image">
            <img
              src={spaceImage}
              alt="Cheerful learning space with toys and books for young children"
            />
          </div>
          <div className="col-text">
            <h2>Our space</h2>
            <p>
              Our classrooms and play areas are designed to be bright, safe, and full of opportunities. From cosy reading corners to outdoor play, we give children the space to learn, move, and grow together.
            </p>
          </div>
        </div>
      </section>
      <style>{`
        .page { padding-bottom: var(--space-2xl); }
        .section { padding: var(--space-2xl) var(--space-md); }
        .container { max-width: 1000px; margin: 0 auto; }
        .page-hero { background: linear-gradient(180deg, var(--color-sky) 0%, var(--color-bg) 100%); }
        .page-hero h1 { color: var(--color-primary-dark); text-align: center; }
        .lead {
          font-size: 1.2rem;
          color: var(--color-text-soft);
          text-align: center;
          max-width: 640px;
          margin: 0 auto;
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-xl);
          align-items: center;
        }
        @media (min-width: 768px) {
          .two-col { grid-template-columns: 1fr 1fr; }
          .reverse .col-image { order: 2; }
          .reverse .col-text { order: 1; }
        }
        .col-image img {
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-medium);
        }
        .col-text h2 { color: var(--color-secondary); }
        .col-text p { margin: 0 0 var(--space-md); }
        .values-list {
          list-style: none;
          padding: 0;
          margin: 0;
          max-width: 560px;
        }
        .values-list li {
          position: relative;
          padding-left: var(--space-lg);
          margin-bottom: var(--space-sm);
          font-weight: 500;
        }
        .values-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--color-secondary);
          font-weight: 700;
        }
        .our-space { background: var(--color-cream); }
      `}</style>
    </div>
  )
}
