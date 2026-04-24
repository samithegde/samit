import { useFadeIn } from '../hooks/useFadeIn'

interface Project {
  name: string
  description: string
  tags: string[]
  github?: string
  devpost?: string
  live?: string
  icon: string
}

const projects: Project[] = [
  {
    name: 'ProjectAlpha',
    description: 'A tool that does something really cool. Built at a hackathon over 24 hours. Won best overall at HackMIT 2024.',
    tags: ['React','Node.js','OpenAI'],
    github: 'https://github.com/samithegde',
    devpost: 'https://devpost.com/samithegde',
    icon: 'Ó',
  },
  {
    name: 'DevTool CLI',
    description: 'An open-source command-line utility that automates repetitive dev tasks. 200+ stars on GitHub.',
    tags: ['Go','CLI','Open Source'],
    github: 'https://github.com/samithegde',
    icon: 'ò',
  },
  {
    name: 'NotesApp',
    description: 'Minimalist markdown notes with instant sync. Built because I was unhappy with every other notes app.',
    tags: ['Next.js','TypeScript','Supabase'],
    github: 'https://github.com/samithegde',
    live: 'https://example.com',
    icon: '✦',
  },
  {
    name: 'ML Experiment Tracker',
    description: 'Lightweight alternative to Weights & Biases for tracking ML runs. Local-first, zero setup.',
    tags: ['Python','SQLite','ML'],
    github: 'https://github.com/samithegde',
    icon: 'ò',
  },
]

export default function Projects() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem' }}>

      <div className="accent-bar fade-item" data-delay="0.06" />
      <p className="fade-item" data-delay="0.06" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem' }}>
        Projects
      </p>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.05, marginBottom: '0.2rem' }}>
        Things I've
      </h2>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 200, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--tan)', marginBottom: '2.5rem' }}>
        built.&nbsp;<span className="wing wing-float" style={{ fontSize: '1.5rem' }}>Ó</span>
      </h2>

      <div className="fade-item" data-delay="0.2" style={{ display: 'grid', gap: 12 }}>
        {projects.map(({ name, description, tags, github, devpost, live, icon }) => (
          <div key={name} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
              <h3 style={{ fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 13, color: 'var(--tan)' }}>{icon}</span>
                {name}
              </h3>
              <div style={{ display: 'flex', gap: 10 }}>
                {github  && <a href={github}  className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">GitHub</a>}
                {devpost && <a href={devpost} className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Devpost</a>}
                {live    && <a href={live}    className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Live</a>}
              </div>
            </div>
            <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
              {description}
            </p>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="fade-item" data-delay="0.27" style={{ marginTop: '2rem', display: 'flex', gap: '1.25rem' }}>
        <a href="https://github.com/samithegde"  className="ext-link" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> All repos on GitHub
        </a>
        <a href="https://devpost.com/samithegde" className="ext-link" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> Devpost profile
        </a>
      </div>
    </div>
  )
}
