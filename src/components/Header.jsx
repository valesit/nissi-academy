import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          Nissi Academy
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="hamburger" aria-hidden />
          <span className="hamburger" aria-hidden />
          <span className="hamburger" aria-hidden />
        </button>
        <nav id="main-nav" className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <ul>
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--color-white);
          box-shadow: var(--shadow-soft);
        }
        .header-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: var(--space-sm) var(--space-md);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-md);
        }
        .logo {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--color-primary-dark);
          letter-spacing: -0.02em;
        }
        .logo:hover {
          color: var(--color-secondary);
        }
        .menu-toggle {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 44px;
          height: 44px;
          padding: 0;
          border: none;
          border-radius: var(--radius-sm);
          background: var(--color-cream);
        }
        .menu-toggle:hover {
          background: var(--color-sky);
        }
        .hamburger {
          display: block;
          width: 22px;
          height: 3px;
          border-radius: 2px;
          background: var(--color-primary-dark);
          margin: 0 auto;
        }
        .nav ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .nav a {
          display: block;
          padding: var(--space-sm) var(--space-md);
          font-weight: 600;
          color: var(--color-text);
          border-radius: var(--radius-sm);
        }
        .nav a:hover,
        .nav a.active {
          color: var(--color-primary-dark);
          background: var(--color-cream);
        }
        .nav {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--color-white);
          box-shadow: var(--shadow-medium);
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        .nav-open {
          max-height: 400px;
        }
        .nav-open ul {
          padding: var(--space-sm) 0;
        }
        @media (min-width: 768px) {
          .menu-toggle {
            display: none;
          }
          .nav {
            position: static;
            max-height: none;
            box-shadow: none;
            background: transparent;
          }
          .nav ul {
            flex-direction: row;
            gap: var(--space-xs);
          }
          .nav a {
            padding: var(--space-xs) var(--space-sm);
          }
        }
      `}</style>
    </header>
  )
}
