import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import WingDivider from '../components/WingDivider'
import { FloatingGlyphs, ScrollReveal } from '../components/WingAnimations'

const recentItems = [
  { label: 'JAMHacks 10 | Best Developer Tool', type: 'Blog', route: 'https://www.linkedin.com/feed/update/urn:li:activity:7475300885968093184/' },
  { label: 'SillyMouse - Logitech G502 Playground', type: 'Project', route: '/projects' },
  { label: 'Chorely - Youth Freelancing', type: 'Project',    route: '/projects'     },
  { label: 'Chichen Itza - Detail Shots',        type: 'Blog', route: 'https://www.instagram.com/p/DV_vJiqD5kA/?img_index=1' },
]

export default function Home() {
  useFadeIn()
  const nav = useNavigate()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem 4rem', position: 'relative' }}>
      <FloatingGlyphs count={12} className="home-glyphs" />

      <div className="fade-item" data-delay="0.06" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '2rem' }}>
        <span className="wing wing-pulse" style={{ fontSize: 12, color: 'var(--tan)' }}>●</span>
        <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300 }}>
          WingDing Enthusiast
        </span>
      </div>

      {/* Hero name */}
      <h1 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(3.2rem,9vw,6rem)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.025em', marginBottom: '0.3rem' }}>
        Samit
      </h1>
      <h1 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(3.2rem,9vw,6rem)', fontWeight: 200, lineHeight: 1.0, letterSpacing: '-0.025em', color: 'var(--tan)', marginBottom: '1.8rem' }}>
        Hegde.
        <span className="wing wing-float" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', marginLeft: '0.4rem', color: 'var(--tan)' }}>«</span>
      </h1>

      {/* Tagline */}
      <p className="fade-item" data-delay="0.2" style={{ fontSize: 16, fontWeight: 300, color: 'var(--muted)', maxWidth: 420, lineHeight: 1.8, marginBottom: '2.5rem' }}>
        Student at STL CHS. Software engineer, designer, musician. I make things that live on the internet.
      </p>

      {/* CTA buttons */}
      <div className="fade-item" data-delay="0.27" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: '4rem' }}>
        <button className="btn-primary" onClick={() => nav('/projects')}>
          <span className="wing" style={{ fontSize: 12 }}>Ó</span> View projects
        </button>
        <button className="btn-secondary" onClick={() => nav('/contact')}>
          Get in touch
        </button>
      </div>

      {/* Social links */}
      <div className="fade-item" data-delay="0.34" style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: '5rem' }}>
        <span style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--border)', textTransform: 'uppercase', fontWeight: 300 }}>Find me</span>
        <a href="https://github.com/samithegde"   className="social-btn" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>d</span> GitHub
        </a>
        <a href="https://devpost.com/samithegde"  className="social-btn" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>Ó</span> Devpost
        </a>
        <a href="https://www.linkedin.com/in/samit-hegde-3b782b280/" className="social-btn" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>ÿ</span> LinkedIn
        </a>
        <a href="https://www.instagram.com/ssrrulesofl" className="social-btn" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>✿</span> Instagram
        </a>
        <a href="https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE" className="social-btn" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>❍</span> Spotify
        </a>
      </div>

      <WingDivider />

      <div className="fade-item" data-delay="0.4">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Recent activity
        </p>
        <div>
          {recentItems.map(({ label, type, route }) => (
            <div key={label} className="blog-row" onClick={() => nav(route)}>
              <span className="blog-title">{label}</span>
              <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>
                {type === 'Project' ? 'Ó' : '✦'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
