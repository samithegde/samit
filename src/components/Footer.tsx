export default function Footer() {
  const socialLinks = [
    { label: 'GitHub',   href: 'https://github.com/samithegde',   icon: 'd' },
    { label: 'Devpost',  href: 'https://devpost.com/samithegde',  icon: 'Ó' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/', icon: 'ÿ' },
    { label: 'Instagram',href: 'https://www.instagram.com/ssrrulesofl', icon: '✿' },
    { label: 'Spotify',  href: 'https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE', icon: '❍' },
  ]

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '1.5rem 1.5rem 2rem',
      maxWidth: 820,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            className="social-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{ padding: '8px 14px' }}
          >
            <span className="wing" style={{ fontSize: 14, color: 'var(--tan)' }}>{icon}</span>
            <span>{label}</span>
          </a>
        ))}
      </div>
      <span style={{ fontSize: 11, fontWeight: 300, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6, marginTop: '0.5rem' }}>
        <span className="wing" style={{ fontSize: 9, color: 'var(--tan-mid)' }}>✦</span>
        © 2025 Samit Hegde
      </span>
    </footer>
  )
}
