import { Link } from 'react-router-dom'

const heroImage = 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80'
const highlights = [
  {
    title: 'Safe & caring',
    description: 'A nurturing environment where every child feels at home.',
    icon: '🛡️',
  },
  {
    title: 'Play-based learning',
    description: 'We learn through play, curiosity, and discovery.',
    icon: '🎨',
  },
  {
    title: 'Inclusive for all',
    description: 'Celebrating every child’s unique strengths and background.',
    icon: '🌈',
  },
]

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-image-wrap">
          <img
            src={heroImage}
            alt="Children playing and learning together in a bright, cheerful classroom"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <h1>Nissi Academy</h1>
          <p className="hero-tagline">Where little minds grow with joy.</p>
          <p className="hero-blurb">
            A playful kindergarten for South African children. We believe in learning through play, kindness, and community.
          </p>
          <div className="hero-cta">
            <Link to="/programs" className="btn btn-primary">Our programs</Link>
            <Link to="/contact" className="btn btn-secondary">Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="section why-nissi">
        <div className="container">
          <h2>Why Nissi?</h2>
          <p className="section-lead">
            We’re more than a kindergarten—we’re a place where your child can explore, make friends, and build a love for learning in a safe, colourful space.
          </p>
          <div className="highlights">
            {highlights.map((item) => (
              <article key={item.title} className="highlight-card">
                <span className="highlight-icon" aria-hidden>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/about" className="btn btn-primary">Learn more about us</Link>
          </div>
        </div>
      </section>
      <style>{`
        .page { padding-bottom: var(--space-2xl); }
        .hero {
          position: relative;
          min-height: 85vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
        }
        .hero-image-wrap {
          position: absolute;
          inset: 0;
        }
        .hero-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(244, 162, 97, 0.85) 0%, rgba(42, 157, 143, 0.75) 100%);
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 640px;
          padding: var(--space-lg);
          color: var(--color-white);
        }
        .hero-content h1 {
          color: var(--color-white);
          text-shadow: 0 2px 10px rgba(0,0,0,0.2);
          margin-bottom: var(--space-sm);
        }
        .hero-tagline {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          margin: 0 0 var(--space-md);
        }
        .hero-blurb {
          margin: 0 0 var(--space-lg);
          font-size: 1.05rem;
          opacity: 0.95;
        }
        .hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
          justify-content: center;
        }
        .btn {
          display: inline-block;
          padding: var(--space-sm) var(--space-lg);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 1rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn:focus-visible { outline-offset: 3px; }
        .btn-primary {
          background: var(--color-white);
          color: var(--color-primary-dark);
          border: none;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-medium);
        }
        .btn-secondary {
          background: transparent;
          color: var(--color-white);
          border: 2px solid var(--color-white);
        }
        .btn-secondary:hover {
          background: var(--color-white);
          color: var(--color-secondary);
        }
        .section { padding: var(--space-2xl) var(--space-md); }
        .container { max-width: 1000px; margin: 0 auto; }
        .section h2 {
          text-align: center;
          color: var(--color-primary-dark);
          margin-bottom: var(--space-sm);
        }
        .section-lead {
          text-align: center;
          font-size: 1.15rem;
          color: var(--color-text-soft);
          max-width: 600px;
          margin: 0 auto var(--space-xl);
        }
        .highlights {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }
        @media (min-width: 640px) {
          .highlights { grid-template-columns: repeat(3, 1fr); }
        }
        .highlight-card {
          background: var(--color-card);
          padding: var(--space-lg);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-soft);
          text-align: center;
          transition: transform 0.2s ease;
        }
        .highlight-card:hover { transform: translateY(-4px); }
        .highlight-icon { font-size: 2.5rem; display: block; margin-bottom: var(--space-sm); }
        .highlight-card h3 { color: var(--color-secondary); margin-bottom: var(--space-xs); }
        .highlight-card p { margin: 0; color: var(--color-text-soft); }
        .section-cta { text-align: center; }
      `}</style>
    </div>
  )
}
