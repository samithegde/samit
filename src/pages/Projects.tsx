import { useEffect, useState } from 'react'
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
  const [clock, setClock] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const departureTime = (index: number) => {
    const date = new Date(clock)
    date.setMinutes(Math.ceil((date.getMinutes() + 1) / 10) * 10 + index * 10, 0, 0)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  }

  return (
    <main className="editorial-page projects-page">
      <section className="airport-hall fade-item" data-delay="0.06" aria-label="Project departures board">
        <div className="departure-board">
          <div className="departure-board-screen">
            <div className="departure-board-heading">
              <div className="departure-board-title">
                <svg className="departure-plane" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M3 17.5 29 5l-8.5 23-4.2-8.4L3 17.5Zm13.3 2.1 8.5-9.2" />
                </svg>
                <h2>DEPARTURES</h2>
              </div>
              <time className="departure-clock" dateTime={clock.toISOString()}>
                {clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
              </time>
            </div>
            <div className="departure-table-wrap">
              <div className="departure-table-head" aria-hidden="true">
                <span>TIME</span>
                <span>TO</span>
                <span>FLIGHT</span>
                <span>GATE</span>
                <span>STATUS</span>
              </div>
              <div className="project-list">
                {projects.map(({ name, description, tags, github, devpost, live, itch, soundtrack, submission, icon }, index) => {
                  const links = [
                    github && { label: 'GitHub', href: github },
                    devpost && { label: 'Devpost', href: devpost },
                    submission && { label: 'Submission', href: submission },
                    itch && { label: 'itch.io', href: itch },
                    soundtrack && { label: 'Soundtrack', href: soundtrack },
                    live && { label: 'Live', href: live },
                  ].filter((link): link is { label: string; href: string } => Boolean(link))
                  const flightCode = tags[0].toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3)

                  return (
                    <article
                      key={name}
                      className={`project-row project-row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} fade-item`}
                      data-delay={String(Math.min(0.04 + index * 0.025, 0.25))}
                    >
                      <time className="project-time">{departureTime(index)}</time>
                      <div className="project-destination">
                        <h3>
                          <span className="wing project-icon" aria-hidden="true">{icon}</span>
                          {name}
                        </h3>
                        <p className="project-description">{description}</p>
                      </div>
                      <span className="project-flight">{flightCode} {String(100 + index * 17).padStart(3, '0')}</span>
                      <div className="project-tags">
                        {tags.slice(1).map(tag => <span key={tag} className="tag">{tag}</span>)}
                      </div>
                      <div className="project-links">
                        <span className="project-status">ON TIME</span>
                        {links.map(({ label, href }) => (
                          <a key={label} href={href} className="ext-link" target="_blank" rel="noreferrer">
                            {label}<span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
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
