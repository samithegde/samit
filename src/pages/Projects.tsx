import { useFadeIn } from '../hooks/useFadeIn'
import { FloatingGlyphs } from '../components/WingAnimations'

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
    name: 'Clarity',
    description: 'Your personal AI guide to the digital world | Best Developer Tool JAMHacks 10',
    tags: ['Electron', 'React', 'Hackathon'],
    github: 'https://github.com/samithegde/clarity',
    devpost: 'https://devpost.com/software/clarity-evbi9r',
    icon: '✦',
  },
  {
    name: 'Hack404',
    description: 'Official website for Hack404, a student-run hackathon. Worked on applications, participant portal, etc.',
    tags: ['Next.js', 'TypeScript', 'Hackathon'],
    live: 'https://hack404.dev/',
    github: 'https://github.com/PowerUnitYouthOrganization/hack404-2025',
    icon: 'ò',
  },
  {
    name: 'Memordle',
    description: 'Colours flash for half a second, then vanish into memory.',
    tags: ['Vite', 'TypeScript', 'HTML'],
    live: 'https://memordle.vercel.app/',
    icon: '✦',
  },
  {
    name: 'SillyMouse',
    description: 'A fun and interactive mouse tester, optimized for the Logitech G502.',
    tags: ['React', 'TypeScript', 'Game'],
    live: 'https://sillymouse.vercel.app/',
    github: 'https://github.com/samithegde/mouse',
    icon: 'Ó',
  },
  {
    name: 'Chorely',
    description: 'A collaborative app for finding errands around your city. Made for RecessHacks 2025',
    tags: ['React', 'Hackathon', 'App'],
    github: 'https://github.com/samithegde/chorely',
    devpost: 'https://devpost.com/software/chorely-youth-freelancing',
    icon: '✦',
  },
  {
    name: 'Snak3d',
    description: 'A simple 3D Snake game using the Three.js 3D library.',
    tags: ['JavaScript', 'Game', '3D'],
    live: 'https://samithegde.github.io/snak3d',
    github: 'https://github.com/samithegde/snak3d',
    icon: 'ò',
  },
  {
    name: 'GradeStats',
    description: 'A tool to calculate and visualize your grades, made for YCDSB schools.',
    tags: ['React', 'TypeScript', 'Tool'],
    github: 'https://github.com/samithegde/GradeStats',
    live: 'https://samithegde.github.io/GradeStats/',
    icon: 'Ó',
  },
]

export default function Projects() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem', position: 'relative' }}>
      <FloatingGlyphs count={8} className="page-glyphs" />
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
