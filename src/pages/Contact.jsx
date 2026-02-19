import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page contact-page">
      <section className="section page-hero">
        <div className="container">
          <h1>Contact us</h1>
          <p className="lead">We’d love to hear from you. Get in touch to ask about places, schedule a visit, or say hello.</p>
        </div>
      </section>

      <section className="section contact-content">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Visit or call</h2>
            <p><strong>Address</strong><br />123 Learning Lane, Johannesburg, South Africa</p>
            <p><strong>Phone</strong><br /><a href="tel:+27111234567">+27 11 123 4567</a></p>
            <p><strong>Email</strong><br /><a href="mailto:hello@nissiacademy.co.za">hello@nissiacademy.co.za</a></p>
          </div>
          <div className="contact-form-wrap">
            <h2>Send a message</h2>
            {submitted ? (
              <div className="form-success">
                <p>Thank you! We’ll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label htmlFor="name">Your name</label>
                <input type="text" id="name" name="name" required placeholder="e.g. Thandi M." />
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required placeholder="you@example.com" />
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={4} required placeholder="How can we help?" />
                <button type="submit" className="btn btn-primary">Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <style>{`
        .page { padding-bottom: var(--space-2xl); }
        .section { padding: var(--space-2xl) var(--space-md); }
        .container { max-width: 1000px; margin: 0 auto; }
        .page-hero { background: linear-gradient(180deg, var(--color-coral) 0%, var(--color-bg) 100%); }
        .page-hero h1 { color: var(--color-primary-dark); text-align: center; }
        .lead {
          font-size: 1.2rem;
          color: var(--color-text-soft);
          text-align: center;
          max-width: 560px;
          margin: 0 auto;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-xl);
        }
        @media (min-width: 640px) {
          .contact-grid { grid-template-columns: 1fr 1fr; }
        }
        .contact-info h2,
        .contact-form-wrap h2 { color: var(--color-secondary); margin-bottom: var(--space-md); }
        .contact-info p { margin: 0 0 var(--space-md); }
        .contact-form label {
          display: block;
          font-weight: 600;
          margin-bottom: var(--space-xs);
        }
        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: var(--space-sm);
          margin-bottom: var(--space-md);
          border: 2px solid var(--color-sky);
          border-radius: var(--radius-sm);
          font-family: var(--font-body);
          font-size: 1rem;
        }
        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: var(--color-primary);
        }
        .contact-form .btn { width: 100%; text-align: center; margin-top: var(--space-sm); }
        .form-success {
          background: var(--color-sky);
          padding: var(--space-lg);
          border-radius: var(--radius-md);
          text-align: center;
        }
        .form-success p { margin: 0; font-weight: 600; color: var(--color-text); }
      `}</style>
    </div>
  )
}
