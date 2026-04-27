import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const PAGE_GLYPHS = ['✦', '❖', '✧', '◆', '❧', '☙', '✿', '❀', '✺', '❋', '✜', '✛', '✝', '☩', '⊕', '✵', '✶', '◈', '◉', '◎']

const ANIMATIONS = [
  'wingdings-burst',
  'wingdings-spin',
  'wingdings-spiral',
  'wingdings-zoom-shake',
  'wingdings-bounce',
  'wingdings-wave',
  'wingdings-shake',
] as const

interface PageLoadGlyphsProps {
  duration?: number
  onComplete?: () => void
}

export default function PageLoadGlyphs({ duration = 1200, onComplete }: PageLoadGlyphsProps) {
  const location = useLocation()
  const [glyphs, setGlyphs] = useState<{ id: number; char: string; animation: string; style: React.CSSProperties }[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    
    // Generate random glyphs for the page load animation
    const newGlyphs = Array.from({ length: 12 }, (_, i) => {
      const char = PAGE_GLYPHS[Math.floor(Math.random() * PAGE_GLYPHS.length)]
      const animation = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)]
      
      // Random positions across the ENTIRE screen
      const positions = [
        { top: '8%', left: '15%' },
        { top: '12%', right: '12%' },
        { top: '25%', left: '35%' },
        { top: '45%', right: '30%' },
        { top: '50%', left: '50%' },
        { top: '55%', right: '45%' },
        { top: '70%', left: '20%' },
        { top: '75%', right: '25%' },
        { top: '35%', left: '8%' },
        { top: '60%', right: '15%' },
        { top: '20%', right: '35%' },
        { top: '85%', left: '40%' },
      ][i]

      const sizes = [72, 96, 120, 84, 108, 64, 132, 78, 88, 100, 76, 92]

      return {
        id: i,
        char,
        animation,
        style: {
          position: 'fixed' as const,
          ...positions,
          fontSize: sizes[i],
          color: 'var(--tan)',
          opacity: 0,
          zIndex: 100,
          pointerEvents: 'none' as const,
        },
      }
    })

    setGlyphs(newGlyphs)
    setIsVisible(true)

    // Trigger page fade-in while glyphs are animating
    const pageFadeIn = setTimeout(() => {
      onComplete?.()
    }, 800)

    // Fade out after duration
    const fadeOut = setTimeout(() => {
      setIsVisible(false)
    }, duration - 500)

    // Clean up after animation
    const cleanup = setTimeout(() => {
      setGlyphs([])
      setIsMounted(false)
    }, duration)

    return () => {
      clearTimeout(pageFadeIn)
      clearTimeout(fadeOut)
      clearTimeout(cleanup)
    }
  }, [location.pathname, duration, onComplete])

  if (!isMounted || glyphs.length === 0) return null

  return (
    <>
      {/* Backdrop overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: '#1a1714',
          zIndex: 99,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.6s ease',
          pointerEvents: 'none',
        }}
      />
      
      {/* Glyphs */}
      {glyphs.map((glyph) => (
        <span
          key={glyph.id}
          className={glyph.animation}
          style={{
            ...glyph.style,
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          {glyph.char}
        </span>
      ))}
    </>
  )
}