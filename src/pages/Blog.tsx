import { useFadeIn } from '../hooks/useFadeIn'
import { FloatingGlyphs } from '../components/WingAnimations'

interface Post {
  title: string
  excerpt: string
  date: string
}

const posts: Post[] = [
  {
    title: 'Reducing Our Carbon Footprint — Samit',
    excerpt: '2 min read, for SVBF Youth.',
    date: 'Jan. 2023',
  },
  {
    title: 'The Division of Class and Limits of Wealth',
    excerpt: 'Written for ENG3UY class',
    date: 'Apr. 2026',
  },
  {
    title: 'JAMHacks 10 | Best Developer Tool',
    excerpt: 'While other apps make you switch between tabs, Clarity is already there.',
    date: 'Jun. 2026',
  }
]

export default function Blog() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem', position: 'relative' }}>
      <FloatingGlyphs count={8} className="page-glyphs" />

      <div className="accent-bar fade-item" data-delay="0.06" />
      <p className="fade-item" data-delay="0.06" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem' }}>
        Blog
      </p>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.05, marginBottom: '0.2rem' }}>
        Writing &amp;
      </h2>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 200, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--tan)', marginBottom: '2.5rem' }}>
        notes.&nbsp;<span className="wing wing-float" style={{ fontSize: '1.5rem' }}>✦</span>
      </h2>

      <div className="fade-item" data-delay="0.2">
        {posts.map(({ title, excerpt, date }, i) => (
          <a
            key={title}
            className="blog-row"
            href={
              i === 0
                ? 'https://svbfyouth.medium.com/jnana-spandana-case-study-reducing-our-carbon-footprint-samit-b4a5787badc'
                : i === 1
                ? 'https://jumpshare.com/share/wnX9wrhjAavaZxNZVbGz'
                : 'https://www.linkedin.com/feed/update/urn:li:activity:7475300885968093184/'
            }
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            
            <div>
              <span className="blog-title">{title}</span>
              <p style={{ fontSize: 12, fontWeight: 300, color: 'var(--muted)', marginTop: 4, lineHeight: 1.6 }}>
                {excerpt}
              </p>
            </div>
            <span style={{ fontSize: 11, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>
              {date}
            </span>
          </a>
        ))}
      </div>

      <p className="fade-item" data-delay="0.27" style={{ fontSize: 12, fontWeight: 300, color: 'var(--border)', marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="wing" style={{ fontSize: 11, color: 'var(--tan-mid)' }}>✦</span>
        More posts coming soon.
      </p>
    </div>
  )
}
