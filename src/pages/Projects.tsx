import { useFadeIn } from '../hooks/useFadeIn'
import SakuraScene from '../components/SakuraScene'

interface Project {
  name: string
  description: string
  tags: string[]
  github?: string
  devpost?: string
  live?: string
  itch?: string
  soundtrack?: string
  submission?: string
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
    name: 'Undertale: Last Chance',
    description: 'A fan-made Undertale prequel featuring bullet-hell boss battles and choices that shape the ending.',
    tags: ['Unity', 'C#', 'Game'],
    itch: 'https://ssrrules.itch.io/ulc',
    soundtrack: 'https://untitled.stream/library/project/KXX8qWpLuVD2q2xPbJiHc',
    icon: '\u2726',
  },
  {
    name: 'Cibo',
    description: 'A food discovery app for finding restaurants, tracking dishes, and exploring new cuisines.',
    tags: ['React Native', 'Expo', 'AI'],
    github: 'https://github.com/RandomPerson5571/HackTheSkies',
    devpost: 'https://devpost.com/software/cibo-otdzbr',
    icon: '\u2726',
  },
  {
    name: 'Signify',
    description: 'A sign language translation project that turns hand gestures into text and speech.',
    tags: ['Accessibility', 'Computer Vision', 'AI'],
    github: 'https://github.com/samithegde/signify',
    submission: 'https://hack-hub-base44.base44.app/SubmissionDetail?id=6a8a17fa1145c17b5dda5c10',
    icon: '\u2726',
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
    <main className="editorial-page projects-page">
      <SakuraScene />
      <header className="editorial-heading">
        <div className="accent-bar fade-item" data-delay="0.06" />
        <p className="editorial-kicker fade-item" data-delay="0.06">Projects</p>
        <h1 className="editorial-title fade-item" data-delay="0.13">
          Things I've<br />built.<span className="wing wing-float editorial-title-mark" aria-hidden="true">Ó</span>
        </h1>
      </header>
      <div className="project-list">
        {projects.map(({ name, description, tags, github, devpost, live, itch, soundtrack, submission, icon }, index) => (
          <article
            key={name}
            className={`project-row project-row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} fade-item`}
            data-delay={String(Math.min(0.08 + index * 0.08, 0.32))}
          >
            <div className="project-heading">
              <h2>
                <span className="wing project-icon" aria-hidden="true">{icon}</span>
                {name}
              </h2>
            </div>
            <div className="project-detail">
              <p className="project-description">{description}</p>
              <div className="project-links">
                {github  && <a href={github}  className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">GitHub</a>}
                {devpost && <a href={devpost} className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Devpost</a>}
                {submission && <a href={submission} className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Submission</a>}
                {itch    && <a href={itch}    className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Play on itch.io</a>}
                {soundtrack && <a href={soundtrack} className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Soundtrack</a>}
                {live    && <a href={live}    className="ext-link" style={{ fontSize: 12 }} target="_blank" rel="noreferrer">Live</a>}
              </div>
              <div className="project-tags">
                {tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-profiles fade-item" data-delay="0.27">
        <a href="https://github.com/samithegde"  className="ext-link" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> All repos on GitHub
        </a>
        <a href="https://devpost.com/samithegde" className="ext-link" target="_blank" rel="noreferrer">
          <span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> Devpost profile
        </a>
      </div>
    </main>
  )
}
