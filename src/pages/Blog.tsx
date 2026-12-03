import { useFadeIn } from '../hooks/useFadeIn'
import SakuraScene from '../components/SakuraScene'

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
    <main className="editorial-page blog-page">
      <SakuraScene />
      <header className="editorial-heading">
        <div className="accent-bar fade-item" data-delay="0.06" />
        <p className="editorial-kicker fade-item" data-delay="0.06">Blog</p>
        <h1 className="editorial-title fade-item" data-delay="0.13">
          Writing &amp;<br />notes.<span className="wing wing-float editorial-title-mark" aria-hidden="true">✦</span>
        </h1>
      </header>

      <section className="blog-content">
        {posts.map(({ title, excerpt, date }, i) => (
          <a
            key={title}
            className="blog-row fade-item"
            data-delay={String(0.08 + i * 0.08)}
            href={
              i === 0
                ? 'https://svbfyouth.medium.com/jnana-spandana-case-study-reducing-our-carbon-footprint-samit-b4a5787badc'
                : i === 1
                ? 'https://jumpshare.com/share/wnX9wrhjAavaZxNZVbGz'
                : 'https://www.linkedin.com/feed/update/urn:li:activity:7475300885968093184/'
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="blog-entry">
              <h2 className="blog-title">{title}</h2>
              <p className="blog-excerpt">
                {excerpt}
              </p>
            </div>
            <span className="blog-date">
              {date}
            </span>
          </a>
        ))}
        <p className="blog-note fade-item" data-delay="0.27">
          <span className="wing" aria-hidden="true">✦</span>
          More posts coming soon.
        </p>
      </section>

    </main>
  )
}
