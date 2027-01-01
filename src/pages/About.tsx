import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import WingDivider from '../components/WingDivider'
import SakuraScene from '../components/SakuraScene'

const awards = [
  {
    title: 'Best Developer Tool | Clarity',
    issuer: 'JAMHacks',
    date: 'Jun 2026',
    description: 'Your personal AI guide to the digital world.',
  },
  {
    title: 'Ontario Volunteer Service Award',
    issuer: 'Government of Ontario',
    date: 'Apr 2026',
    description: 'Recognized for volunteer contributions to community events.',
  },
]


const experience: {
  company: string
  location: string
  period: string
  roles: { title: string; period: string; location?: string; details?: string[] }[]
}[] = [
  {
    company: 'VEX Robotics',
    location: '',
    period: 'Seasonal \u00b7 2 yrs 7 mos',
    roles: [
      {
        title: 'Software Programmer',
        location: 'Richmond Hill, Ontario, Canada',
        period: 'Jun 2024 - Present \u00b7 2 yrs 7 mos',
        details: [
          'Built robotics competition software and tooling for team operations.',
          'Supported the Launch Signature Event with control systems and demos.',
        ],
      },
      {
        title: 'Drive Team',
        period: 'Jun 2024 - Mar 2026 \u00b7 1 yr 10 mos',
        details: [
          'Operated the robot during matches while directing strategy and timing.',
          'Collaborated closely with designers and drivers for competition performance.',
        ],
      },
      {
        title: 'Computer Aided Design Engineer',
        location: 'Hybrid',
        period: 'Dec 2025 - Present \u00b7 1 yr 1 mo',
        details: [
          'Work with Autodesk Fusion 360 for mechanism design and project engineering.',
          'Coordinate engineering tasks across robot systems and event preparations.',
        ],
      },
      {
        title: 'Social Media Manager - 82855T',
        period: 'Aug 2025 - Present \u00b7 1 yr 5 mos',
        details: [
          'Lead content creation and promotion for team outreach and events.',
          'Manage platforms to grow community engagement and program awareness.',
        ],
      },
    ],
  },
  {
    company: 'Algorithm Alchemists',
    location: '',
    period: '7 mos',
    roles: [
      {
        title: 'Marketing',
        period: 'Jun 2026 - Present \u00b7 7 mos',
      },
      {
        title: 'Web Development Lead Teacher',
        period: 'Jul 2026 - Present \u00b7 6 mos',
        location: 'Remote',
      },
    ],
  },
  {
    company: 'St. Theresa of Lisieux CHS Computer Science Club',
    location: 'Richmond Hill, Ontario, Canada · On-site',
    period: 'Seasonal',
    roles: [
      {
        title: 'Executive',
        period: 'Oct 2025 - Jun 2026',
        details: [
          'Mentored students in HTML, JavaScript, CSS, and engines like Godot.',
          'Supported student-led projects using Hack Club resources and tools.',
        ],
      },
    ],
  },
  {
    company: 'Hack404',
    location: 'Ontario, Canada · Hybrid',
    period: 'Mar 2025 – Present · Seasonal',
    roles: [
      {
        title: 'Co-Director',
        location: 'Ontario, Canada · Hybrid',
        period: 'Jul 2026 - Seasonal',
        details: [
          'Co-direct Hack404 and help lead its seasonal hackathon program.',
        ],
      },
      {
        title: 'Web Developer',
        period: 'Mar 2025 – Aug 2025',
        details: [
          'Built the official hackathon website, participant portal, and event pages.',
        ],
      },
    ],
  },
  {
    company: 'Vaughan FBLA',
    location: 'Vaughan, Ontario, Canada · Remote',
    period: 'Oct 2024 – Jun 2025',
    roles: [
      {
        title: 'General Member',
        period: 'Oct 2024 – Jun 2025',
        details: [
          'Participated in business leadership programs and team presentations.',
        ],
      },
    ],
  },
  {
    company: 'Model United Nations',
    location: 'Richmond Hill, Ontario, Canada · On-site',
    period: 'Oct 2023 – Jun 2024',
    roles: [
      {
        title: 'General Member',
        period: 'Oct 2023 – Jun 2024',
        details: [
          'Developed public speaking, critical thinking, and debate skills.',
        ],
      },
    ],
  },
]

const volunteering = [
  {
    role: 'Volunteer',
    organization: 'City of Vaughan',
    period: 'Seasonal',
    focus: 'Children',
    details: ['Timekeeping and setup at Vaughan sports events.'],
  },
  {
    role: 'Youth Member',
    organization: 'Havyaka Association of the Americas',
    period: 'Jul 2023 – Present · 3 yrs',
    focus: 'Arts and Culture',
    details: ['Emcee for events, deliver speeches, and design fliers.'],
  },
]

const education = [
  { school: 'St. Theresa of Lisieux Catholic High School', degree: 'OSSD, Secondary School', period: 'Sep 2023 – Jun 2027', details: 'Grade: 11' },
]

const certifications = [
  { name: 'Level 6 Piano', issuer: 'The Royal Conservatory of Music', date: 'Mar 2025' },
  { name: 'Level 6 Theory – First Class Honours with Distinction', issuer: 'The Royal Conservatory of Music', date: 'Oct 2024' },
  { name: 'Standard First Aid with CPR C', issuer: 'Lifesaving Society Ontario', date: 'Oct 2023' },
  { name: 'Bronze Cross', issuer: 'Lifesaving Society Ontario', date: 'Jun 2023' },
]

const photoWall = [
  { src: '/photowall/optimized/Hack404-Web.webp', alt: 'Samit with the Hack404 team', label: 'IMG_02.jpg' },
  { src: '/photowall/optimized/img-3.webp', alt: 'Samit at an event with other attendees', label: 'IMG_03.jpg' },
  { src: '/photowall/optimized/jamhacks.webp', alt: 'Samit holding an award at JAMHacks', label: 'IMG_04.jpg' },
  { src: '/photowall/optimized/service-award.webp', alt: 'Samit receiving the Ontario Volunteer Service Award', label: 'IMG_05.jpg' },
  { src: '/photowall/optimized/missing.webp', alt: 'Samit working on a robotics competition robot', label: 'IMG_01.jpg' },
] as const

const skills = [
  'Computer Programming', 'Web Development', 'Visual Web Developer', 'Robotics', 'Team Leadership',
  'Strategic Planning', 'Software Project Management', 'Problem Solving', 'Public Speaking',
  'Critical Thinking', 'Autodesk Fusion 360'
]

const wcaEvents = [
  {
    event: '3×3×3 Cube',
    single: '25.92',
    singleRanks: { NR: '5,893', CR: '43,478', WR: '160,179' },
    average: '31.48',
    averageRanks: { NR: '5,893', CR: '43,559', WR: '160,289' },
  },
  {
    event: '2×2×2 Cube',
    single: '7.22',
    singleRanks: { NR: '4,603', CR: '34,216', WR: '119,193' },
    average: '9.68',
    averageRanks: { NR: '4,345', CR: '32,269', WR: '112,854' },
  },
  {
    event: '4×4×4 Cube',
    single: '2:01.93',
    singleRanks: { NR: '2,554', CR: '20,765', WR: '71,048' },
    average: '—',
    averageRanks: null,
  },
  {
    event: 'Pyraminx',
    single: '14.29',
    singleRanks: { NR: '4,045', CR: '30,830', WR: '104,832' },
    average: '20.16',
    averageRanks: { NR: '4,040', CR: '30,613', WR: '103,795' },
  },
]

const mathDistinctions = [
  { contest: 'Canadian Computing Competition (Senior)', years: '2026' },
  { contest: 'Fermat Mathematics Contest', years: '2026' },
  { contest: 'Canadian Senior Mathematics Contest', years: '2025' },
  { contest: 'Cayley Mathematics Contest', years: '2025' },
  { contest: 'Pascal Mathematics Contest', years: '2024' },
  { contest: 'Canadian Junior Mathematics Contest', years: '2023, 2024' },
]

const roboticsResults = [
  {
    season: 'Override',
    event: 'Caution Tape VEX V5 Halloween Qualifier',
    result: '#17 event rank',
    detail: '4–2–0 match record · WP / AP / SP: 8 / 42 / 318',
    href: 'https://robotstatistics.com/event/64234',
  },
  {
    season: 'Override',
    event: 'Toronto VEX V5RC Override: December',
    result: '#8 event rank',
    detail: 'WP / AP / SP: 10 / 42 / 268',
    href: 'https://robotstatistics.com/teams/82855T',
  },
  {
    season: 'Push Back',
    event: 'Ontario HS Provincial Championships',
    result: '#20 in Robot Skills',
    detail: '135 points · 77 autonomous + 58 driver',
    href: 'https://robotstatistics.com/event/skills/62874',
  },
  {
    season: 'Push Back',
    event: 'Caution Tape Lunar New Year Qualifier',
    result: '#8 event rank',
    detail: '4–2–0 match record',
    href: 'https://robotstatistics.com/event/63276',
  },
]

export default function About() {
  useFadeIn()
  const [statsOpen, setStatsOpen] = useState(false)
  const [previewPhoto, setPreviewPhoto] = useState<(typeof photoWall)[number] | null>(null)
  const [previewRotation, setPreviewRotation] = useState({ x: 0, y: 0 })
  const [isPreviewDragging, setIsPreviewDragging] = useState(false)
  const dragPosition = useRef<{ x: number; y: number; pointerId: number } | null>(null)
  const [wallRotations, setWallRotations] = useState<Record<number, { x: number; y: number }>>({})
  const [draggingWallIndex, setDraggingWallIndex] = useState<number | null>(null)
  const wallDrag = useRef<{ index: number; pointerId: number; x: number; y: number; moved: boolean } | null>(null)
  const suppressedWallClick = useRef<number | null>(null)

  useEffect(() => {
    if (!previewPhoto) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewPhoto(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [previewPhoto])

  return (
    <main className="editorial-page about-page">
      <SakuraScene />
      <header className="editorial-heading">
        <div className="accent-bar fade-item" data-delay="0.06" />
        <p className="editorial-kicker fade-item" data-delay="0.06">
        About me
        </p>
        <h1 className="editorial-title fade-item" data-delay="0.13">
          <span>Samit</span>
          <span>Hegde</span>
        </h1>
        <h2 className="editorial-subtitle fade-item" data-delay="0.13">
          Student at St. Theresa of Lisieux Catholic High School
        </h2>
        <div className="stats-sign-wrap">
          <button
            className="stats-sign"
            type="button"
            aria-expanded={statsOpen}
            aria-controls="about-stats"
            onClick={() => setStatsOpen(open => !open)}
          >
            <span className="stats-sign-eyebrow">Stats overview</span>
            <span className="stats-sign-label">{statsOpen ? 'Close Dropdown' : 'Open Dropdown'}</span>
            <span className="stats-sign-arrow" aria-hidden="true">{statsOpen ? '↑' : '↓'}</span>
          </button>
        </div>
      </header>
      <section
        className={`stats-pullout${statsOpen ? ' is-open' : ''}`}
        id="about-stats"
        aria-labelledby="stats-title"
        aria-hidden={!statsOpen}
      >
        <div className="stats-pullout-inner">
          <div className="stats-page">
            <div className="stats-page-heading">
              <div>
                <h2 id="stats-title">Competition &amp; profile stats</h2>
              </div>
              <span className="stats-page-mark" aria-hidden="true">✦</span>
            </div>

            <section className="stats-block" aria-labelledby="math-heading">
              <div className="stats-block-heading">
                <div>
                  <p className="stats-kicker">University of Waterloo · CEMC</p>
                  <h3 id="math-heading">Math &amp; computing distinctions</h3>
                </div>
              </div>
              <ul className="distinction-list">
                {mathDistinctions.map(({ contest, years }) => (
                  <li key={contest}>
                    <span><strong>{contest}</strong><span className="distinction-award">Distinction</span></span>
                    <span className="distinction-years">{years}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="stats-block" aria-labelledby="robotics-heading">
              <div className="stats-block-heading">
                <div>
                  <p className="stats-kicker">Team 82855T · VEX Robotics</p>
                  <h3 id="robotics-heading">Robotics results</h3>
                </div>
                <a href="https://robotstatistics.com/teams/82855T" target="_blank" rel="noreferrer" tabIndex={statsOpen ? 0 : -1}>
                  82855T STL Talos ↗
                </a>
              </div>
              <ul className="robotics-results">
                {roboticsResults.map(({ season, event, result, detail, href }) => (
                  <li key={`${season}-${event}`}>
                    <div className="robotics-result-event">
                      <span className="robotics-season">{season}</span>
                      <strong>{event}</strong>
                      <span>{detail}</span>
                    </div>
                    <a href={href} target="_blank" rel="noreferrer" tabIndex={statsOpen ? 0 : -1}>{result} ↗</a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="stats-block" aria-labelledby="wca-heading">
              <div className="stats-block-heading">
                <div>
                  <p className="stats-kicker">Speedcubing</p>
                  <h3 id="wca-heading">WCA rankings</h3>
                </div>
                <a href="https://www.worldcubeassociation.org/persons/2024HEGD01" target="_blank" rel="noreferrer" tabIndex={statsOpen ? 0 : -1}>
                  WCA ID 2024HEGD01 ↗
                </a>
              </div>
              <div className="stats-table-scroll">
                <table className="wca-stats-table">
                  <thead>
                    <tr>
                      <th scope="col">Event</th>
                      <th scope="col">Single</th>
                      <th scope="col">Single rank<br /><span>NR · CR · WR</span></th>
                      <th scope="col">Average</th>
                      <th scope="col">Average rank<br /><span>NR · CR · WR</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {wcaEvents.map(({ event, single, singleRanks, average, averageRanks }) => (
                      <tr key={event}>
                        <th scope="row">{event}</th>
                        <td>{single}</td>
                        <td>{singleRanks.NR} · {singleRanks.CR} · {singleRanks.WR}</td>
                        <td>{average}</td>
                        <td>{averageRanks
                          ? `${averageRanks.NR} · ${averageRanks.CR} · ${averageRanks.WR}`
                          : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="stats-table-note">Rank order: national (NR), continental (CR), world (WR). Results shown from your WCA profile.</p>
            </section>

            <section className="stats-block" aria-labelledby="jetpunk-heading">
              <div className="stats-block-heading">
                <div>
                  <p className="stats-kicker">Geography</p>
                  <h3 id="jetpunk-heading">JetPunk</h3>
                </div>
                <span className="stats-username">Username: <strong>samit</strong></span>
              </div>
              <div className="jetpunk-stats">
                <div className="jetpunk-rank-stat">
                  <strong>#19,737</strong>
                  <span>Quizmaker rank</span>
                  <sub>878 takes</sub>
                </div>
                <div><strong>66</strong><span>Level</span></div>
                <div><strong>99.23</strong><span>Percentile</span></div>
              </div>
            </section>
          </div>
        </div>
      </section>
      <section className="about-overview fade-item" data-delay="0.2">
        <div>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)', marginBottom: '1.2rem' }}>
            I am a high school student and aspiring software engineer with experience in robotics, web development, and leadership. I enjoy building real-world projects, competing in hackathons, and contributing to my school and community through clubs and organizations.
          </p>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)', marginBottom: '1.2rem' }}>
            My interests include computer programming, robotics, public speaking, and music. I am always eager to learn new skills and take on new challenges.
          </p>
        </div>
        <div>
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="wing" style={{ fontSize: 12, color: 'var(--tan)' }}>ò</span> Skills
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {skills.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
          <div>
            <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="wing" style={{ fontSize: 12, color: 'var(--tan)' }}>d</span> Profiles
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a href="https://github.com/samithegde"      className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>d</span> github.com/samithegde</a>
              <a href="https://devpost.com/samithegde"     className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>Ó</span> devpost.com/samithegde</a>
              <a href="https://www.linkedin.com/in/samit-hegde-3b782b280/" className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ÿ</span> linkedin.com/in/samit-hegde-3b782b280</a>
              <a href="https://www.instagram.com/ssrsfl" className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>✿</span> @ssrsfl</a>
            </div>
          </div>
        </div>
      </section>
      <section className="photo-wall fade-item" data-delay="0.22" aria-label="Photo wall">
        <div className="photo-wall-layout">
          {photoWall.map(({ src, alt, label }, index) => (
            <figure
              className={`photo-wall-item photo-wall-item-${index + 1}${draggingWallIndex === index ? ' is-dragging' : ''}`}
              key={src}
              style={{
                '--wall-tilt-x': `${wallRotations[index]?.x ?? 0}deg`,
                '--wall-tilt-y': `${wallRotations[index]?.y ?? 0}deg`,
              } as CSSProperties}
            >
              <button
                type="button"
                className="photo-wall-preview-trigger"
                data-cursor="drag"
                aria-label={`Preview ${alt}`}
                onPointerDown={event => {
                  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return
                  suppressedWallClick.current = null
                  event.currentTarget.setPointerCapture(event.pointerId)
                  wallDrag.current = {
                    index,
                    pointerId: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                    moved: false,
                  }
                  setDraggingWallIndex(index)
                }}
                onPointerMove={event => {
                  const drag = wallDrag.current
                  if (!drag || drag.index !== index || drag.pointerId !== event.pointerId) return
                  const deltaX = event.clientX - drag.x
                  const deltaY = event.clientY - drag.y
                  if (!drag.moved && Math.hypot(deltaX, deltaY) > 3) {
                    drag.moved = true
                  }
                  if (!drag.moved) return
                  drag.x = event.clientX
                  drag.y = event.clientY
                  setWallRotations(current => {
                    const rotation = current[index] ?? { x: 0, y: 0 }
                    return {
                      ...current,
                      [index]: {
                        x: Math.max(-42, Math.min(42, rotation.x - deltaY * 0.55)),
                        y: rotation.y + deltaX * 0.55,
                      },
                    }
                  })
                }}
                onPointerUp={event => {
                  const drag = wallDrag.current
                  if (!drag || drag.index !== index || drag.pointerId !== event.pointerId) return
                  if (drag.moved) suppressedWallClick.current = index
                  wallDrag.current = null
                  setDraggingWallIndex(null)
                }}
                onPointerCancel={event => {
                  if (wallDrag.current?.pointerId !== event.pointerId) return
                  wallDrag.current = null
                  suppressedWallClick.current = null
                  setDraggingWallIndex(null)
                }}
                onClick={() => {
                  if (suppressedWallClick.current === index) {
                    suppressedWallClick.current = null
                    return
                  }
                  setPreviewRotation(wallRotations[index] ?? { x: 0, y: 0 })
                  setPreviewPhoto(photoWall[index])
                }}
              >
                <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
          <span className="photo-wall-note photo-wall-note-robotics" aria-hidden="true">STL Robotics</span>
          <span className="photo-wall-note photo-wall-note-hack404" aria-hidden="true">Hack404</span>
          <span className="photo-wall-note photo-wall-note-jamhacks" aria-hidden="true">JAMHacks 70</span>
          <span className="photo-wall-note photo-wall-note-ovsa" aria-hidden="true">OVSA</span>
        </div>
        <p className="photo-wall-hint">Drag a print to spin it · click to open</p>
      </section>
      <section className="editorial-section fade-item" data-delay="0.24">
        <p className="section-heading gold" style={{ marginBottom: '1rem' }}>Awards</p>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {awards.map(({ title, issuer, date, description }) => (
            <article key={title} className="card award-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
                <div>
                  <p className="award-title">{title}</p>
                  <p className="award-meta">Issued by {issuer}</p>
                </div>
                <p className="award-date">{date}</p>
              </div>
              <p className="award-description">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <WingDivider />
      <section className="editorial-section fade-item" data-delay="0.27">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Experience
        </p>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {experience.map(({ company, location, period, roles }) => (
            <article key={company} className="card exp-card">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'start' }}>
                <div>
                  <p className="exp-company">{company}</p>
                  {location && <p className="exp-location">{location}</p>}
                </div>
                <p className="exp-period">{period}</p>
              </div>
              <div style={{ marginTop: '1.1rem', display: 'grid', gap: '1rem' }}>
                {roles.map(({ title, period: rolePeriod, location: roleLocation, details }) => (
                  <div key={title}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'baseline' }}>
                      <p className="exp-role">{title}</p>
                      <p className="exp-period">{rolePeriod}</p>
                    </div>
                    {roleLocation && <p className="exp-location">{roleLocation}</p>}
                    {details?.length ? (
                      <ul className="exp-details" style={{ marginLeft: '0.8rem' }}>
                        {details.map((detail, index) => (
                          <li key={index}>{detail}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <WingDivider />
      <section className="editorial-section fade-item" data-delay="0.31">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Volunteering
        </p>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {volunteering.map(({ role, organization, period, focus, details }) => (
            <article key={role + organization} className="card volunteer-card">
              <div style={{ display: 'grid', gap: '0.45rem' }}>
                <p className="vol-role">{role}</p>
                <p className="vol-meta">{organization} · {focus}</p>
                <p className="vol-period">{period}</p>
                {details?.length ? (
                  <ul className="vol-details">
                    {details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <WingDivider />
      <section className="editorial-section fade-item" data-delay="0.33">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Education
        </p>
        {education.map(({ school, degree, period, details }) => (
          <div key={school} className="resume-row">
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{school}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{degree} {details && <span>• {details}</span>}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{period}</p>
          </div>
        ))}
      </section>
      <WingDivider />
      <section className="editorial-section fade-item" data-delay="0.39">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Certifications
        </p>
        {certifications.map(({ name, issuer, date }) => (
          <div key={name} className="resume-row">
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{name}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{issuer}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{date}</p>
          </div>
        ))}
      </section>
      {previewPhoto && createPortal(
        <div
          className="photo-preview-backdrop"
          role="presentation"
          onClick={event => {
            if (event.target === event.currentTarget) setPreviewPhoto(null)
          }}
        >
          <div
            className="photo-preview-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${previewPhoto.alt}`}
            onKeyDown={event => {
              if (event.key !== 'Tab') return
              const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
              const firstButton = buttons[0]
              const lastButton = buttons[buttons.length - 1]
              if (event.shiftKey && document.activeElement === firstButton) {
                event.preventDefault()
                lastButton?.focus()
              } else if (!event.shiftKey && document.activeElement === lastButton) {
                event.preventDefault()
                firstButton?.focus()
              }
            }}
          >
            <button type="button" className="photo-preview-close" aria-label="Close preview" autoFocus onClick={() => setPreviewPhoto(null)}>
              ×
            </button>
            <figure
              className={`photo-preview-figure${isPreviewDragging ? ' is-dragging' : ''}`}
              onPointerDown={event => {
                if (!event.isPrimary) return
                if (event.pointerType === 'mouse' && event.button !== 0) return
                event.preventDefault()
                event.currentTarget.setPointerCapture(event.pointerId)
                dragPosition.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
                setIsPreviewDragging(true)
              }}
              onPointerMove={event => {
                const drag = dragPosition.current
                if (drag?.pointerId === event.pointerId) {
                  const deltaX = event.clientX - drag.x
                  const deltaY = event.clientY - drag.y
                  dragPosition.current = { ...drag, x: event.clientX, y: event.clientY }
                  setPreviewRotation(rotation => ({
                    x: Math.max(-42, Math.min(42, rotation.x - deltaY * 0.55)),
                    y: rotation.y + deltaX * 0.55,
                  }))
                  return
                }

                if (event.pointerType !== 'mouse') return
                const card = event.currentTarget.querySelector('.photo-preview-card')
                if (!card) return
                const bounds = card.getBoundingClientRect()
                if (!bounds.width || !bounds.height) return
                const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5
                const vertical = (event.clientY - bounds.top) / bounds.height - 0.5
                setPreviewRotation({
                  x: Math.max(-22, Math.min(22, -vertical * 44)),
                  y: Math.max(-22, Math.min(22, horizontal * 44)),
                })
              }}
              onPointerUp={event => {
                if (dragPosition.current?.pointerId !== event.pointerId) return
                dragPosition.current = null
                setIsPreviewDragging(false)
                const bounds = event.currentTarget.getBoundingClientRect()
                if (
                  event.clientX < bounds.left || event.clientX > bounds.right ||
                  event.clientY < bounds.top || event.clientY > bounds.bottom
                ) setPreviewRotation({ x: 0, y: 0 })
              }}
              onPointerCancel={event => {
                if (dragPosition.current?.pointerId !== event.pointerId) return
                dragPosition.current = null
                setIsPreviewDragging(false)
                setPreviewRotation({ x: 0, y: 0 })
              }}
              onPointerLeave={() => {
                if (!dragPosition.current) setPreviewRotation({ x: 0, y: 0 })
              }}
            >
              <div
                className="photo-preview-card"
                style={{
                  transform: `rotateX(${previewRotation.x}deg) rotateY(${previewRotation.y}deg)`,
                }}
              >
                <img src={previewPhoto.src} alt={previewPhoto.alt} draggable={false} />
                <div className="photo-preview-card-back" aria-hidden="true" />
              </div>
              <figcaption>{previewPhoto.label}</figcaption>
            </figure>
            <p className="photo-preview-hint">Move over to tilt, or drag horizontally to spin the photo.</p>
          </div>
        </div>,
        document.body,
      )}
    </main>
  )
}
