import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import { FloatingGlyphs } from '../components/WingAnimations'

interface ContactLink {
  label: string
  value: string
  href: string
  icon: string
}

const links: ContactLink[] = [
  { label: 'Email',    value: 'samit.hegde2009@gmail.com',           href: 'mailto:samit.hegde2009@gmail.com',            icon: '*'  },
  { label: 'GitHub',   value: 'github.com/samithegde',        href: 'https://github.com/samithegde',       icon: 'd'  },
  { label: 'Devpost',  value: 'devpost.com/samithegde',       href: 'https://devpost.com/samithegde',      icon: 'Ó'  },
  { label: 'LinkedIn', value: 'linkedin.com/in/samit-hegde',   href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/',  icon: 'ÿ'  },
  { label: 'Instagram',value: '@ssrrulesofl',              href: 'https://www.instagram.com/ssrrulesofl', icon: '✿'  },
  { label: 'Spotify',  value: 'Artist Page',                href: 'https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE', icon: '❍'  },
]

export default function Contact() {
  useFadeIn()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem', position: 'relative' }}>
      <FloatingGlyphs count={8} className="page-glyphs" />

      <div className="accent-bar fade-item" data-delay="0.06" />
      <p className="fade-item" data-delay="0.06" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem' }}>
        Contact
      </p>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.05, marginBottom: '0.2rem' }}>
        Let's talk
      </h2>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 200, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--tan)', marginBottom: '1.5rem' }}>
        something.&nbsp;<span className="wing wing-float" style={{ fontSize: '1.5rem' }}>✉</span>
      </h2>

      <p className="fade-item" data-delay="0.2" style={{ fontSize: 14, fontWeight: 300, color: 'var(--muted)', maxWidth: 400, lineHeight: 1.8, marginBottom: '2.5rem' }}>
        Hit me up! (please) (i need an internship)
      </p>

      {/* Profile link cards */}
      <div className="fade-item" data-delay="0.2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, maxWidth: 480, marginBottom: '3rem' }}>
        {links.map(({ label, value, href, icon }) => (
          <a key={label} href={href} className="contact-card" target="_blank" rel="noreferrer">
            <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--tan)', textTransform: 'uppercase', fontWeight: 300, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
              <span className="wing" style={{ fontSize: 11 }}>{icon}</span> {label}
            </p>
            <p style={{ fontSize: 13, fontWeight: 400 }}>{value}</p>
          </a>
        ))}
      </div>

      {/* Contact form */}
      <div className="fade-item" data-delay="0.27" style={{ maxWidth: 440 }}>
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
    </div>
  )
}
