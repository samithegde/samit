import { useFadeIn } from '../hooks/useFadeIn'
import WingDivider from '../components/WingDivider'

const skills = ['TypeScript','React','Node.js','Python','Go','PostgreSQL','Docker','AWS','Next.js','Tailwind']

const experience = [
  { role: 'Software Engineer Intern', company: 'Some Cool Company', period: 'Summer 2024' },
  { role: 'Undergraduate Researcher', company: 'University Lab',    period: '2023–2024'   },
]

export default function About() {
  useFadeIn()

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '5.5rem 1.5rem' }}>

      <div className="accent-bar fade-item" data-delay="0.06" />
      <p className="fade-item" data-delay="0.06" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 300, marginBottom: '0.75rem' }}>
        About me
      </p>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.05, marginBottom: '0.2rem' }}>
        Building at the
      </h2>
      <h2 className="fade-item" data-delay="0.13" style={{ fontSize: 'clamp(2.4rem,7vw,4.5rem)', fontWeight: 200, letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--tan)', marginBottom: '2.5rem' }}>
        edge of ideas.&nbsp;<span className="wing" style={{ fontSize: '1.5rem' }}>«</span>
      </h2>

      <div className="fade-item" data-delay="0.2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)', marginBottom: '1.2rem' }}>
            Hey, I'm Samit — a software engineer who loves turning half-baked ideas into real things people use. I care about clean code, good UX, and shipping fast.
          </p>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)', marginBottom: '1.2rem' }}>
            I've competed in hackathons, built production apps, and contributed to open source. When I'm not coding, I'm reading, exploring new tools, or writing.
          </p>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)' }}>
            Currently looking for interesting problems to work on.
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
              <a href="https://github.com/samithegde"      className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> github.com/samithegde</a>
              <a href="https://devpost.com/samithegde"     className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> devpost.com/samithegde</a>
              <a href="https://linkedin.com/in/samithegde" className="ext-link" target="_blank" rel="noreferrer"><span className="wing" style={{ fontSize: 10, color: 'var(--tan)' }}>ü</span> linkedin.com/in/samithegde</a>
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
          <div key={role} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="wing" style={{ fontSize: 11, color: 'var(--tan)' }}>l</span>{role}
              </p>
              <p style={{ fontSize: 13, fontWeight: 300, color: 'var(--muted)', marginTop: 3 }}>{company}</p>
            </div>
            <p style={{ fontSize: 12, color: 'var(--tan)', fontWeight: 300, whiteSpace: 'nowrap' }}>{period}</p>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--border)' }} />
      </div>
    </div>
  )
}
