import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import SakuraScene from '../components/SakuraScene'

interface ContactLink {
  label: string
  value: string
  href: string
}

const links: ContactLink[] = [
  { label: 'GitHub', value: 'github.com/samithegde', href: 'https://github.com/samithegde' },
  { label: 'Devpost', value: 'devpost.com/samithegde', href: 'https://devpost.com/samithegde' },
  { label: 'LinkedIn', value: 'linkedin.com/in/samit-hegde', href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/' },
  { label: 'Instagram', value: '@ssrsfl', href: 'https://www.instagram.com/ssrsfl' },
]

export default function Contact() {
  useFadeIn()

  const [recipient, setRecipient] = useState('hegde@samit.app')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const message = String(formData.get('message') ?? '')
    const subject = `Portfolio message from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`.replace(/\n/g, '\r\n')

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.assign(mailtoUrl)
  }

  return (
    <main className="editorial-page contact-page">
      <SakuraScene />
      <header className="editorial-heading">
        <div className="accent-bar fade-item" data-delay="0.06" />
        <p className="editorial-kicker fade-item" data-delay="0.06">Contact</p>
        <h1 className="editorial-title fade-item" data-delay="0.13">Let's talk<br />something.</h1>
      </header>

      <section className="contact-content" aria-label="Contact details and message form">
        <p className="contact-note fade-item" data-delay="0.2">
          Interested in internships and projects in software, web, and robotics.
        </p>

        <div className="contact-links">
          <div className="contact-card contact-email-card fade-item" data-delay="0.08">
            <p className="contact-card-label">Email</p>
            <select
              className="contact-email-select"
              aria-label="Choose a contact email"
              value={recipient}
              onChange={event => setRecipient(event.target.value)}
            >
              <option value="hegde@samit.app">hegde@samit.app</option>
              <option value="samit.hegde2009@gmail.com">samit.hegde2009@gmail.com</option>
              <option value="samit.hegde@power-unit.org">samit.hegde@power-unit.org</option>
            </select>
            <a className="contact-email-link" href={`mailto:${recipient}`}>Compose email</a>
          </div>
          {links.map(({ label, value, href }, index) => (
            <a
              key={label}
              href={href}
              className="contact-card fade-item"
              data-delay={String(0.15 + index * 0.07)}
              target="_blank"
              rel="noreferrer"
            >
              <p className="contact-card-label">{label}</p>
              <p>{value}</p>
            </a>
          ))}
        </div>

        <section className="contact-form fade-item" data-delay="0.27" aria-labelledby="contact-form-title">
          <h2 className="contact-form-title" id="contact-form-title">Send a message</h2>
          <p className="contact-form-note">This opens a prefilled draft in your email app. You will send it there.</p>
          <form onSubmit={handleSubmit} className="contact-message-form">
            <label className="sr-only" htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required />
            <label className="sr-only" htmlFor="contact-email">Your email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Email" required />
            <label className="sr-only" htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" placeholder="Message" rows={4} required />
            <button type="submit" className="btn-primary contact-submit">Continue in email</button>
          </form>
        </section>
      </section>
    </main>
  )
}
