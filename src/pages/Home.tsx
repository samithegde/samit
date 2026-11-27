import { NavLink, useLocation } from 'react-router-dom'
import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { handleArrowKeyNavigation } from '../utils/arrowKeyNavigation'

type LayerOffset = { x: number; y: number }
type ActiveDrag = { key: string; pointerId: number; startX: number; startY: number; offset: LayerOffset }

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Home() {
  const { pathname } = useLocation()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [layerOffsets, setLayerOffsets] = useState<Record<string, LayerOffset>>({})
  const [draggingKey, setDraggingKey] = useState<string | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const activeDrag = useRef<ActiveDrag | null>(null)
  const activeIndex = Math.max(0, links.findIndex(({ to }) => to === pathname))
  const selectedIndex = hoveredIndex ?? focusedIndex ?? activeIndex
  const date = new Date()
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const dateTime = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

  const renderLayer = (key: string, className: string) => {
    const offset = layerOffsets[key] ?? { x: 0, y: 0 }
    const style = { '--drag-x': `${offset.x}px`, '--drag-y': `${offset.y}px` } as CSSProperties

    const startDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      if (event.button !== 0) return
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      activeDrag.current = {
        key,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        offset,
      }
      setHasInteracted(true)
      setDraggingKey(key)
    }

    const moveDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      const drag = activeDrag.current
      if (!drag || drag.pointerId !== event.pointerId) return
      setLayerOffsets((current) => ({
        ...current,
        [key]: {
          x: drag.offset.x + event.clientX - drag.startX,
          y: drag.offset.y + event.clientY - drag.startY,
        },
      }))
    }

    const endDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      if (activeDrag.current?.pointerId !== event.pointerId) return
      activeDrag.current = null
      setDraggingKey(null)
      setLayerOffsets((current) => ({ ...current, [key]: { x: 0, y: 0 } }))
    }

    return (
      <span
        key={key}
        className={className}
        aria-hidden="true"
        style={style}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        samit hegde
      </span>
    )
  }

  return (
    <main className="home-page">
      <header className="home-topline">
        <NavLink to="/" className="home-mark">Home <span aria-hidden="true">⟶</span></NavLink>
        <time className="date-label" dateTime={dateTime}>{formattedDate}</time>
      </header>

      <section className="home-hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className={`hero-name${draggingKey ? ' is-dragging' : ''}${hasInteracted ? ' has-interacted' : ''}`} aria-label="Samit Hegde">
          {renderLayer('back', 'hero-shadow hero-shadow-back')}
          {renderLayer('mid', 'hero-shadow hero-shadow-mid')}
          {renderLayer('front', 'hero-front')}
          {renderLayer('lower', 'hero-shadow hero-shadow-mid hero-shadow-lower')}
          {renderLayer('lowest', 'hero-shadow hero-shadow-back hero-shadow-lowest')}
          <span className="hero-dots" aria-hidden="true"><i /><i /><i /></span>
        </h1>
        <p className="home-intro">Student at STL CHS. Software engineer, designer, musician. I make things that live on the internet.</p>
      </section>

      <nav className="home-nav" aria-label="Main navigation" onKeyDown={handleArrowKeyNavigation}>
        <span
          className="home-nav-indicator"
          aria-hidden="true"
          style={{ transform: `translateY(${selectedIndex * 1.2}em)` }}
        >
          &gt;
        </span>
        {links.map(({ to, label }, index) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `home-nav-link${isActive ? ' is-active' : ''}${selectedIndex === index ? ' is-highlighted' : ''}`
            }
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </main>
  )
}
