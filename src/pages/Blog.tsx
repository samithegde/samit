import { useFadeIn } from '../hooks/useFadeIn'

interface Post {
  title: string
  excerpt: string
  date: string
}

const posts: Post[] = [
  {
    title: 'Why I love building small tools',
    excerpt: 'On the joy of making tiny, opinionated things that solve one problem really well.',
    date: 'Dec 2024',
  },
  {
    title: 'What I learned from 10 hackathons',
    excerpt: 'Patterns, mistakes, and a few hard-won lessons from competing under pressure.',
    date: 'Oct 2024',
  },
  {
    title: 'Go vs TypeScript for side projects',
    excerpt: 'A practical breakdown of when I reach for each, and why.',
    date: 'Aug 2024',
  },
  {
    title: 'The case for boring technology',
    excerpt: 'Why I keep reaching for Postgres and Express instead of whatever\'s trendy.',
    date: 'Jun 2024',
  },
  {
    title: 'Reading code you didn\'t write',
    excerpt: 'Strategies I use to understand unfamiliar codebases quickly.',
    date: 'Apr 2024',
  },
]

export default function Blog() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem' }}>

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
        {posts.map(({ title, excerpt, date }) => (
          <div key={title} className="blog-row">
            <div>
              <span className="blog-title">{title}</span>
              <p style={{ fontSize: 12, fontWeight: 300, color: 'var(--muted)', marginTop: 4, lineHeight: 1.6 }}>
                {excerpt}
              </p>
            </div>
            <span style={{ fontSize: 11, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>
              {date}
            </span>
          </div>
        ))}
      </div>

      <p className="fade-item" data-delay="0.27" style={{ fontSize: 12, fontWeight: 300, color: 'var(--border)', marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="wing" style={{ fontSize: 11, color: 'var(--tan-mid)' }}>✦</span>
        More posts coming soon.
      </p>
    </div>
  )
}
