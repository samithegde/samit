export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '1.25rem 1.5rem',
      maxWidth: 820,
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
      zIndex: 1,
    }}>
      <span style={{ fontSize: 12, fontWeight: 300, color: 'var(--border)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="wing" style={{ fontSize: 10, color: 'var(--tan-mid)' }}>✦</span>
        © 2025 Samit Hegde
      </span>
      <div style={{ display: 'flex', gap: '1.25rem' }}>
        <a href="https://linkedin.com/in/samithegde" className="ext-link" style={{ fontSize: 12 }}>LinkedIn</a>
        <a href="https://github.com/samithegde"   className="ext-link" style={{ fontSize: 12 }}>GitHub</a>
        <a href="https://www.instagram.com/ssrrulesofl"   className="ext-link" style={{ fontSize: 12 }}>Instagram</a>
        <a href="https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE"   className="ext-link" style={{ fontSize: 12 }}>Spotify</a>
        <a href="https://devpost.com/samithegde"  className="ext-link" style={{ fontSize: 12 }}>Devpost</a>
      </div>
    </footer>
  )
}
