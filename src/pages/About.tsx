import { useFadeIn } from '../hooks/useFadeIn'
import WingDivider from '../components/WingDivider'
import { FloatingGlyphs, ScrollReveal } from '../components/WingAnimations'

const experience = [
  { role: 'Social Media Manager', company: 'STL Robotics (8285T)', period: 'Aug 2025 – Present' },
  { role: 'Software Programmer', company: 'STL Robotics', period: 'Jun 2024 – Present, Richmond Hill, ON' },
  { role: 'Web Developer', company: 'Hack404', period: 'Mar 2025 – Aug 2025, Ontario (Hybrid)' },
  { role: 'General Member', company: 'Vaughan FBLA', period: 'Oct 2024 – Jun 2025, Remote' },
  { role: 'General Member', company: 'Model United Nations', period: 'Oct 2023 – Jun 2024, Richmond Hill, ON' },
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
      <WingDivider />
      <div className="fade-item" data-delay="0.27">
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '1.25rem' }}>
          Experience
        </p>
        {experience.map(({ role, company, period }) => (
          <div key={role + company} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{role}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{company}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{period}</p>
          </div>
        ))}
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
