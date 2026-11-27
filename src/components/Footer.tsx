export default function Footer() {
  const socialLinks = [
    { label: 'GitHub',   href: 'https://github.com/samithegde',   icon: 'd' },
    { label: 'Devpost',  href: 'https://devpost.com/samithegde',  icon: 'Ó' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/', icon: 'ÿ' },
    { label: 'Instagram',href: 'https://www.instagram.com/ssrrulesofl', icon: '✿' },
    { label: 'Spotify',  href: 'https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE', icon: '❍' },
  ]

  return (
    <footer className="site-footer">
      <div className="site-footer-links">
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            className="social-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <span className="wing" style={{ fontSize: 14, color: 'var(--tan)' }}>{icon}</span>
            <span>{label}</span>
          </a>
        ))}
      </div>
      <span className="site-footer-credit">
        <span className="wing" style={{ fontSize: 9, color: 'var(--tan-mid)' }}>✦</span>
        © 2025 Samit Hegde
      </span>
    </footer>
  )
}
