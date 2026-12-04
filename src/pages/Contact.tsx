import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import SakuraScene from '../components/SakuraScene'

interface ContactLink {
  label: string
  value: string
  href: string
  icon: string
}

const links: ContactLink[] = [
  { label: 'GitHub',   value: 'github.com/samithegde',        href: 'https://github.com/samithegde',       icon: 'd'  },
  { label: 'Devpost',  value: 'devpost.com/samithegde',       href: 'https://devpost.com/samithegde',      icon: 'Ó'  },
  { label: 'LinkedIn', value: 'linkedin.com/in/samit-hegde',   href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/',  icon: 'ÿ'  },
  { label: 'Instagram',value: '@ssrsfl',                   href: 'https://www.instagram.com/ssrsfl', icon: '✿'  },
]

export default function Contact() {
  useFadeIn()

  const [recipient, setRecipient] = useState('hegde@samit.app')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <main className="editorial-page contact-page">
      <SakuraScene />
      <header className="editorial-heading">
        <div className="accent-bar fade-item" data-delay="0.06" />
        <p className="editorial-kicker fade-item" data-delay="0.06">Contact</p>
        <h1 className="editorial-title fade-item" data-delay="0.13">
          Let's talk<br />something.<span className="wing wing-float editorial-title-mark" aria-hidden="true">✉</span>
        </h1>
      </header>

      <section className="contact-content">
        <p className="contact-note fade-item" data-delay="0.2">
          Hit me up! (please) (i need an internship)
        </p>

        {/* Profile link cards */}
        <div className="contact-links">
          <div className="contact-card contact-email-card fade-item" data-delay="0.08">
            <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--tan)', textTransform: 'uppercase', fontWeight: 300, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
              <span className="wing" style={{ fontSize: 11 }}>*</span> Email
            </p>
            <select
              className="contact-email-select"
              aria-label="Choose a contact email"
              value={recipient}
              onChange={e => setRecipient(e.target.value)}
            >
              <option value="hegde@samit.app">hegde@samit.app</option>
              <option value="samit.hegde2009@gmail.com">samit.hegde2009@gmail.com</option>
              <option value="samit.hegde@power-unit.org">samit.hegde@power-unit.org</option>
            </select>
            <a className="contact-email-link" href={`mailto:${recipient}`}>Compose email</a>
          </div>
          {links.map(({ label, value, href, icon }, index) => (
            <a key={label} href={href} className="contact-card fade-item" data-delay={String(0.15 + index * 0.07)} target="_blank" rel="noreferrer">
              <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--tan)', textTransform: 'uppercase', fontWeight: 300, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                <span className="wing" style={{ fontSize: 11 }}>{icon}</span> {label}
              </p>
              <p style={{ fontSize: 13, fontWeight: 400 }}>{value}</p>
            </a>
          ))}
        </div>

        {/* Contact form */}
        <div className="contact-form fade-item" data-delay="0.27">
          <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 7 }}>
            <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>✉</span> Send a message
          </p>

          {sent ? (
            <div style={{ padding: '1.25rem', background: 'var(--tan-light)', border: '1px solid var(--tan-mid)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="wing" style={{ fontSize: 18, color: 'var(--tan)' }}>✦</span>
              <p style={{ fontSize: 14, fontWeight: 300, color: 'var(--tan-dark)' }}>Message sent! I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
              <input
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                required
              />
              <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>
                <span className="wing" style={{ fontSize: 12 }}>ü</span> Send
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
