import { useEffect, useRef, useState } from 'react'

// Wingdings that look cool as decorative elements
const DECORATIVE_GLYPHS = ['❖', '✦', '✧', '◆', '◇', '❧', '☙', '✿', '❀', '✺', '❋', '✜', '✛', '✝', '☩', '⊕', '✵', '✶', '◈', '◉', '◎', '○', '●', '◐', '◑', '◒', '◓']

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  duration?: number
}

export function ScrollReveal({ 
  children, 
  delay = 0, 
  direction = 'up', 
  duration = 0.6 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay * 1000)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const transforms: Record<string, string> = {
    up: 'translateY(30px)',
    down: 'translateY(-30px)',
    left: 'translateX(30px)',
    right: 'translateX(-30px)',
    fade: 'translateY(0)',
  }

  const style: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : transforms[direction],
    transition: `opacity ${duration}s ease, transform ${duration}s ease`,
  }

  return <div ref={ref} style={style}>{children}</div>
}

interface FloatingGlyphsProps {
  count?: number
  icons?: string[]
  className?: string
}

export function FloatingGlyphs({ 
  count = 8, 
  icons = DECORATIVE_GLYPHS,
  className = '' 
}: FloatingGlyphsProps) {
  const [glyphs] = useState(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      char: icons[Math.floor(Math.random() * icons.length)],
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 12,
      size: 12 + Math.random() * 24,
      opacity: 0.03 + Math.random() * 0.06,
    }))
  )

  return (
    <div className={className} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {glyphs.map(({ id, char, left, delay, duration, size, opacity }) => (
        <span
          key={id}
          style={{
            position: 'absolute',
            left: `${left}%`,
            bottom: '-50px',
            fontSize: size,
            color: 'var(--tan)',
            opacity,
            animation: `floatUp ${duration}s linear infinite`,
            animationDelay: `${delay}s`,
          }}
        >
          {char}
        </span>
      ))}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: inherit; }
          90% { opacity: inherit; }
          100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

interface GlyphTrailProps {
  glyphs?: string[]
}

export function GlyphTrail({ glyphs = DECORATIVE_GLYPHS }: GlyphTrailProps) {
  const [trail, setTrail] = useState<{ id: number; char: string; x: number; y: number; age: number }[]>([])

  useEffect(() => {
    let id = 0
    const interval = setInterval(() => {
      setTrail(prev => {
        const newTrail = [...prev, {
          id: id++,
          char: glyphs[Math.floor(Math.random() * glyphs.length)],
          x: Math.random() * 100,
          y: 100,
          age: 0,
        }].filter(t => t.age < 100).map(t => ({ ...t, age: t.age + 1 }))
        return newTrail
      })
    }, 800)

    return () => clearInterval(interval)
  }, [glyphs])

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.4 }}>
      {trail.map(t => (
        <span
          key={t.id}
          style={{
            position: 'absolute',
            left: `${t.x}%`,
            top: `${t.y}%`,
            fontSize: 16,
            color: 'var(--tan)',
            opacity: 1 - t.age / 100,
            transform: `scale(${1 - t.age / 200})`,
            transition: 'all 0.5s ease',
          }}
        >
          {t.char}
        </span>
      ))}
    </div>
  )
}

interface PageLoaderProps {
  children: React.ReactNode
}

export function PageLoader({ children }: PageLoaderProps) {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer)
          setTimeout(() => setLoading(false), 300)
          return 100
        }
        return p + Math.random() * 15 + 5
      })
    }, 80)

    return () => clearInterval(timer)
  }, [])

  if (loading) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        background: '#1a1714',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}>
        <span className="wing" style={{ fontSize: 48, color: 'var(--tan)', marginBottom: '1.5rem' }}>
          ✦
        </span>
        <div style={{ 
          width: 120, 
          height: 2, 
          background: 'var(--tan-mid)', 
          borderRadius: 1,
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${Math.min(progress, 100)}%`,
            height: '100%',
            background: 'var(--tan)',
            transition: 'width 0.2s ease',
          }} />
        </div>
        <p style={{ 
          fontSize: 11, 
          color: 'var(--muted)', 
          marginTop: '1rem',
          letterSpacing: '0.1em',
        }}>
          LOADING
        </p>
      </div>
    )
  }

  return <>{children}</>
}

interface CursorTrailProps {
  children: React.ReactNode
}

export function CursorTrail({ children }: CursorTrailProps) {
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([])
  const idRef = useRef(0)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setTrail(prev => [
        ...prev.slice(-12),
        { id: idRef.current++, x: e.clientX, y: e.clientY }
      ])
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <>
      {children}
      {trail.map((point, i) => (
        <span
          key={point.id}
          style={{
            position: 'fixed',
            left: point.x,
            top: point.y,
            fontSize: 8 + (trail.length - i) * 1.5,
            color: 'var(--tan)',
            opacity: (i / trail.length) * 0.15,
            pointerEvents: 'none',
            zIndex: 9999,
            transform: 'translate(-50%, -50%)',
            fontFamily: 'Wingdings, serif',
          }}
        >
          •
        </span>
      ))}
    </>
  )
}