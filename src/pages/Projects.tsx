import { useFadeIn } from '../hooks/useFadeIn'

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
}

const projects: Project[] = [
  {
    name: 'Clarity',
    description: 'An AI guide to the digital world, built with Electron and React. Awarded Best Developer Tool at JAMHacks 10.',
    tags: ['Electron', 'React', 'Hackathon'],
    github: 'https://github.com/samithegde/clarity',
    devpost: 'https://devpost.com/software/clarity-evbi9r',
  },
  {
    name: 'Hack404',
    description: 'Official website for a student-run hackathon, including application and participant portal work.',
    tags: ['Next.js', 'TypeScript', 'Hackathon'],
    live: 'https://hack404.dev/',
    github: 'https://github.com/PowerUnitYouthOrganization/hack404-2025',
  },
  {
    name: 'Undertale: Last Chance',
    description: 'A fan-made Undertale prequel with bullet-hell boss battles and choices that shape the ending.',
    tags: ['Unity', 'C#', 'Game'],
    itch: 'https://ssrrules.itch.io/ulc',
    soundtrack: 'https://untitled.stream/library/project/KXX8qWpLuVD2q2xPbJiHc',
  },
  {
    name: 'Cibo',
    description: 'A food discovery app for finding places to eat, tracking dishes, and exploring new cuisines.',
    tags: ['React Native', 'Expo', 'AI'],
    github: 'https://github.com/RandomPerson5571/HackTheSkies',
    devpost: 'https://devpost.com/software/cibo-otdzbr',
  },
  {
    name: 'Signify',
    description: 'A sign language translation project that turns hand gestures into text and speech.',
    tags: ['Accessibility', 'Computer Vision', 'AI'],
    github: 'https://github.com/samithegde/signify',
    submission: 'https://hack-hub-base44.base44.app/SubmissionDetail?id=6a8a17fa1145c17b5dda5c10',
  },
  /*{
    name: 'Memordle',
    description: 'Colours flash for half a second, then vanish from view.',
    tags: ['Vite', 'TypeScript', 'HTML'],
    live: 'https://memordle.vercel.app/',
  },*/
  {
    name: 'SillyMouse',
    description: 'A fun and interactive mouse tester, optimized for the Logitech G502.',
    tags: ['React', 'TypeScript', 'Game'],
    live: 'https://sillymouse.vercel.app/',
    github: 'https://github.com/samithegde/mouse',
  },
  {
    name: 'Chorely',
    description: 'A collaborative app for finding errands around your city. Made for RecessHacks 2025',
    tags: ['React', 'Hackathon', 'App'],
    github: 'https://github.com/samithegde/chorely',
    devpost: 'https://devpost.com/software/chorely-youth-freelancing',
  },
  /*{
    name: 'Snak3d',
    description: 'A simple 3D Snake game using the Three.js 3D library.',
    tags: ['JavaScript', 'Game', '3D'],
    live: 'https://samithegde.github.io/snak3d',
    github: 'https://github.com/samithegde/snak3d',
  },
  {
    name: 'GradeStats',
    description: 'A tool to calculate and visualize your grades, made for YCDSB schools.',
    tags: ['React', 'TypeScript', 'Tool'],
    github: 'https://github.com/samithegde/GradeStats',
    live: 'https://samithegde.github.io/GradeStats/',
  },*/
]

export default function Projects() {
  useFadeIn()

  return (
    <main className="editorial-page projects-page">
      <section className="airport-hall fade-item" data-delay="0.06" aria-labelledby="projects-title">
        <div className="departure-board">
          <div className="departure-board-screen">
            <div className="departure-board-heading">
              <div className="departure-board-title">
                <svg className="departure-plane" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M3 17.5 29 5l-8.5 23-4.2-8.4L3 17.5Zm13.3 2.1 8.5-9.2" />
                </svg>
                <h1 id="projects-title">PROJECTS</h1>
              </div>
            </div>
            <div className="departure-table-wrap">
              <div className="departure-table-head" aria-hidden="true">
                <span>PROJECT</span>
                <span>BUILT WITH</span>
                <span>LINKS</span>
              </div>
              <div className="project-list">
                {projects.map(({ name, description, tags, github, devpost, live, itch, soundtrack, submission }) => {
                  const links = [
                    github && { label: 'GitHub', href: github },
                    devpost && { label: 'Devpost', href: devpost },
                    submission && { label: 'Submission', href: submission },
                    itch && { label: 'itch.io', href: itch },
                    soundtrack && { label: 'Soundtrack', href: soundtrack },
                    live && { label: 'Live', href: live },
                  ].filter((link): link is { label: string; href: string } => Boolean(link))

                  return (
                    <article
                      key={name}
                      className={`project-row project-row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    >
                      <div className="project-destination">
                        <h2>{name}</h2>
                        <p className="project-description">{description}</p>
                      </div>
                      <div className="project-stack">
                        <span className="project-field-label">Built with</span>
                        <ul className="project-tags" aria-label={`${name} technology stack`}>
                          {tags.map(tag => <li key={tag} className="tag">{tag}</li>)}
                        </ul>
                      </div>
                      <nav className="project-links" aria-label={`${name} project links`}>
                        <span className="project-field-label">Links</span>
                        {links.map(({ label, href }) => (
                          <a key={label} href={href} className="ext-link" target="_blank" rel="noreferrer">
                            {label}<span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </nav>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
