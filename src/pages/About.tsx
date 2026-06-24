import { useFadeIn } from '../hooks/useFadeIn'
import WingDivider from '../components/WingDivider'
import { FloatingGlyphs } from '../components/WingAnimations'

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


const experience = [
  {
    company: 'STL Robotics',
    location: 'Richmond Hill, Ontario, Canada · On-site',
    period: 'Jun 2024 – Present',
    roles: [
      {
        title: 'Software Programmer',
        period: 'Jun 2024 – Present',
        details: [
          'Built robotics competition software and tooling for team operations.',
          'Supported the Launch Signature Event with control systems and demos.',
        ],
      },
      {
        title: 'Drive Team',
        period: 'Jun 2024 – Mar 2026',
        details: [
          'Operated the robot during matches while directing strategy and timing.',
          'Collaborated closely with designers and drivers for competition performance.',
        ],
      },
      {
        title: 'Computer Aided Design Engineer',
        period: 'Dec 2025 – Present',
        details: [
          'Work with Autodesk Fusion 360 for mechanism design and project engineering.',
          'Coordinate engineering tasks across robot systems and event preparations.',
        ],
      },
      {
        title: 'Social Media Manager (82855T Talos)',
        period: 'Aug 2025 – Present',
        details: [
          'Lead content creation and promotion for team outreach and events.',
          'Manage platforms to grow community engagement and program awareness.',
        ],
      },
    ],
  },
  {
    company: 'St. Theresa of Lisieux CHS Computer Science Club',
    location: 'Richmond Hill, Ontario, Canada · On-site',
    period: 'May 2026 – Present',
    roles: [
      {
        title: 'President',
        period: 'May 2026 – Present',
        details: [
          'Lead club activities, student mentorship, and technical workshops.',
          'Guide projects in HTML, JavaScript, CSS, and Godot game development.',
        ],
      },
      {
        title: 'Executive',
        period: 'Oct 2025 – Jun 2026',
        details: [
          'Supported student-led projects using Hack Club resources and tools.',
          'Managed club operations, communications, and event coordination.',
        ],
      },
    ],
  },
  {
    company: 'Hack404',
    location: 'Ontario, Canada · Hybrid',
    period: 'Mar 2025 – Aug 2025',
    roles: [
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

const skills = [
  'Computer Programming', 'Web Development', 'Visual Web Developer', 'Robotics', 'Team Leadership',
  'Strategic Planning', 'Software Project Management', 'Problem Solving', 'Public Speaking',
  'Critical Thinking', 'Autodesk Fusion 360'
]

export default function About() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem', position: 'relative' }}>
      <FloatingGlyphs count={10} className="page-glyphs" />
      <div className="accent-bar fade-item" data-delay="0.06" />
      <p className="fade-item" data-delay="0.06" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem' }}>
        About me
      </p>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.05, marginBottom: '0.2rem' }}>
        Samit Hegde
      </h2>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(1.2rem,4vw,2.5rem)', fontWeight: 200, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--tan)', marginBottom: '2.5rem' }}>
        Student at St. Theresa of Lisieux Catholic High School
      </h2>
      <div className="fade-item" data-delay="0.2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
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
              <a href="https://www.instagram.com/ssrrulesofl" className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>✿</span> @ssrrulesofl</a>
              <a href="https://open.spotify.com/artist/2mbhd13qVwtIut6TJoVKmE" className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>❍</span> Spotify Artist</a>
            </div>
          </div>
        </div>
      </div>
      <div className="fade-item" data-delay="0.24">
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
      </div>
      <WingDivider />
      <div className="fade-item" data-delay="0.27">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Experience
        </p>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {experience.map(({ company, location, period, roles }) => (
            <article key={company} className="card exp-card">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'start' }}>
                <div>
                  <p className="exp-company">{company}</p>
                  <p className="exp-location">{location}</p>
                </div>
                <p className="exp-period">{period}</p>
              </div>
              <div style={{ marginTop: '1.1rem', display: 'grid', gap: '1rem' }}>
                {roles.map(({ title, period: rolePeriod, details }) => (
                  <div key={title}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'baseline' }}>
                      <p className="exp-role">{title}</p>
                      <p className="exp-period">{rolePeriod}</p>
                    </div>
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
      </div>
      <WingDivider />
      <div className="fade-item" data-delay="0.31">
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
      </div>
      <WingDivider />
      <div className="fade-item" data-delay="0.33">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Education
        </p>
        {education.map(({ school, degree, period, details }) => (
          <div key={school} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{school}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{degree} {details && <span>• {details}</span>}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{period}</p>
          </div>
        ))}
      </div>
      <WingDivider />
      <div className="fade-item" data-delay="0.39">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Certifications
        </p>
        {certifications.map(({ name, issuer, date }) => (
          <div key={name} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{name}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{issuer}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
