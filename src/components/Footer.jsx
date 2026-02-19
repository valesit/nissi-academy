import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="tagline">Where little minds grow with joy.</p>
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/programs">Programs</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <p className="copyright">© {new Date().getFullYear()} Nissi Academy. All rights reserved.</p>
      </div>
      <style>{`
        .site-footer {
          margin-top: auto;
          background: var(--color-secondary);
          color: var(--color-white);
          padding: var(--space-xl) var(--space-md);
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }
        .tagline {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.1rem;
          margin: 0 0 var(--space-md);
        }
        .footer-nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }
        .footer-nav a {
          color: var(--color-white);
          font-weight: 500;
        }
        .footer-nav a:hover {
          color: var(--color-accent);
        }
        .copyright {
          font-size: 0.9rem;
          opacity: 0.9;
          margin: 0;
        }
      `}</style>
    </footer>
  )
}
