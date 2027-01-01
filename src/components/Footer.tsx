export default function Footer() {
  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/samithegde' },
    { label: 'Devpost', href: 'https://devpost.com/samithegde' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samit-hegde-3b782b280/' },
    { label: 'Instagram', href: 'https://www.instagram.com/ssrsfl' },
  ]

  return (
    <footer className="site-footer">
      <nav className="site-footer-links" aria-label="Social profiles">
        {socialLinks.map(({ label, href }) => (
          <a key={label} href={href} className="social-btn" target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </nav>
      <span className="site-footer-credit">© 2026 Samit Hegde</span>
    </footer>
  )
}
