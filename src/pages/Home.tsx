import { NavLink } from 'react-router-dom'
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { handleArrowKeyNavigation } from '../utils/arrowKeyNavigation'
import SakuraScene from '../components/SakuraScene'

type ActiveDrag = { pointerId: number; startX: number; startY: number }
const heroLayerSelector = ':scope > .hero-shadow-back, :scope > .hero-shadow-mid, :scope > .hero-front, :scope > .hero-shadow-lower, :scope > .hero-shadow-lowest'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Home() {
  const [date, setDate] = useState(() => new Date())
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [draggingKey, setDraggingKey] = useState<string | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const activeDrag = useRef<ActiveDrag | null>(null)
  useEffect(() => {
    let intervalId: number | undefined
    const timeoutId = window.setTimeout(() => {
      setDate(new Date())
      intervalId = window.setInterval(() => setDate(new Date()), 1000)
    }, 1000 - (Date.now() % 1000))

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [])
  const torontoDate = date.toLocaleDateString('en-US', {
    timeZone: 'America/Toronto',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const formattedTime = date.toLocaleTimeString('en-US', {
    timeZone: 'America/Toronto',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  })
  const torontoTimeZoneName = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Toronto',
    timeZoneName: 'shortOffset',
  }).formatToParts(date).find((part) => part.type === 'timeZoneName')?.value
  if (!torontoTimeZoneName) throw new Error('Could not determine the Toronto UTC offset')
  const torontoUtcOffset = torontoTimeZoneName.replace('GMT', 'UTC')
  const formattedDate = `${torontoDate} in Toronto, Ontario`
  const formattedTimeWithOffset = `${formattedTime} (${torontoUtcOffset})`
  const accessibleDate = `${formattedDate}, ${formattedTimeWithOffset}`
  const dateTime = date.toISOString()

  const moveBackgroundGradient = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const normalizedX = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5))
    const normalizedY = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5))
    const x = normalizedX * 110
    const y = normalizedY * 80
    event.currentTarget.style.setProperty('--gradient-shift-x', `${x.toFixed(1)}px`)
    event.currentTarget.style.setProperty('--gradient-shift-y', `${y.toFixed(1)}px`)
  }

  const resetBackgroundGradient = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--gradient-shift-x', '0px')
    event.currentTarget.style.setProperty('--gradient-shift-y', '0px')
  }

  const resetHeroLayerMotion = (heading: HTMLElement) => {
    heading.querySelectorAll<HTMLElement>(heroLayerSelector).forEach(layer => {
      layer.style.setProperty('--hover-x', '0px')
      layer.style.setProperty('--hover-y', '0px')
    })
  }

  const moveHeroLayers = (event: ReactPointerEvent<HTMLHeadingElement>) => {
    if (event.pointerType === 'touch' || event.currentTarget.classList.contains('is-dragging')) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    const layers = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(heroLayerSelector))

    layers.forEach((layer, index) => {
      const depth = index - (layers.length - 1) / 2
      layer.style.setProperty('--hover-x', `${(-x * depth * 12).toFixed(1)}px`)
      layer.style.setProperty('--hover-y', `${(-y * depth * 8).toFixed(1)}px`)
    })
  }

  const renderLayer = (key: string, className: string) => {
    const startDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      if (event.pointerType === 'touch' || event.button !== 0) return
      event.preventDefault()
      if (event.currentTarget.parentElement instanceof HTMLElement) {
        resetHeroLayerMotion(event.currentTarget.parentElement)
      }
      event.currentTarget.setPointerCapture(event.pointerId)
      activeDrag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
      }
      setHasInteracted(true)
      setDraggingKey(key)
    }

    const moveDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      const drag = activeDrag.current
      if (!drag || drag.pointerId !== event.pointerId) return
      event.currentTarget.style.setProperty('--drag-x', `${event.clientX - drag.startX}px`)
      event.currentTarget.style.setProperty('--drag-y', `${event.clientY - drag.startY}px`)
    }

    const endDrag = (event: ReactPointerEvent<HTMLSpanElement>) => {
      if (activeDrag.current?.pointerId !== event.pointerId) return
      activeDrag.current = null
      event.currentTarget.style.setProperty('--drag-x', '0px')
      event.currentTarget.style.setProperty('--drag-y', '0px')
      setDraggingKey(null)
    }

    return (
      <span
        key={key}
        className={className}
        aria-hidden="true"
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
    <main className="home-page" onPointerMove={moveBackgroundGradient} onPointerLeave={resetBackgroundGradient}>
      <SakuraScene />
      <header className="home-topline">
        <NavLink to="/" className="home-mark">Home <span aria-hidden="true">⟶</span></NavLink>
        <time className="date-label" dateTime={dateTime} aria-label={accessibleDate}>
          <span className="date-text" aria-hidden="true">
            <span className="date-line">{formattedDate}</span>
            <span className="date-line">{formattedTimeWithOffset}</span>
          </span>
        </time>
      </header>

      <section className="home-hero" aria-labelledby="hero-title">
        <h1
          id="hero-title"
          className={`hero-name${draggingKey ? ' is-dragging' : ''}${hasInteracted ? ' has-interacted' : ''}`}
          aria-label="Samit Hegde"
          onPointerMove={moveHeroLayers}
          onPointerLeave={event => resetHeroLayerMotion(event.currentTarget)}
        >
          {renderLayer('back', 'hero-shadow hero-shadow-back')}
          {renderLayer('mid', 'hero-shadow hero-shadow-mid')}
          {renderLayer('front', 'hero-front')}
          {renderLayer('lower', 'hero-shadow hero-shadow-mid hero-shadow-lower')}
          {renderLayer('lowest', 'hero-shadow hero-shadow-back hero-shadow-lowest')}
          <span className="hero-dots" aria-hidden="true"><i /><i /><i /></span>
        </h1>
        <p className="home-intro" style={{ fontSize: '1.3rem' }}>Student at St. Theresa of Lisieux CHS, programmer, designer, musician, director.</p>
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
            onMouseEnter={() => setSelectedIndex(index)}
            onFocus={() => setSelectedIndex(index)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </main>
  )
}
