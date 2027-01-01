import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { lazy, Suspense, useEffect, useRef, useState, type TouchEvent as ReactTouchEvent, type WheelEvent as ReactWheelEvent } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import InvertingCursor from './components/InvertingCursor'
import ThemePicker from './components/ThemePicker'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const Blog = lazy(() => import('./pages/Blog'))
const Contact = lazy(() => import('./pages/Contact'))
const pageRoutes = ['/', '/about', '/projects', '/blog', '/contact']

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return null
}

function ProjectsLoading() {
  return (
    <main className="editorial-page projects-page projects-loading" role="status" aria-label="Loading projects">
      <section className="airport-hall" aria-hidden="true">
        <div className="departure-board">
          <div className="departure-board-screen">
            <div className="departure-board-heading">
              <div className="departure-board-title">
                <svg className="departure-plane" viewBox="0 0 32 32">
                  <path d="M3 17.5 29 5l-8.5 23-4.2-8.4L3 17.5Zm13.3 2.1 8.5-9.2" />
                </svg>
                <h1>PROJECTS</h1>
              </div>
              <p className="departure-board-caption">SOFTWARE / GAMES / TOOLS</p>
            </div>
            <div className="projects-loading-content">
              <p className="projects-loading-label">PREPARING DEPARTURES</p>
              <div className="projects-loading-track">
                <span className="projects-loading-plane">
                  <svg viewBox="0 0 32 32">
                    <path d="M3 17.5 29 5l-8.5 23-4.2-8.4L3 17.5Zm13.3 2.1 8.5-9.2" />
                  </svg>
                </span>
              </div>
              <div className="projects-loading-rows">
                {[0, 1, 2].map(row => (
                  <div className="projects-loading-row" key={row}>
                    <span />
                    <span />
                    <span />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function ProjectsRoute() {
  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowProjects(true)
      return
    }

    const timeoutId = window.setTimeout(() => setShowProjects(true), 1200)
    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <div className="projects-route">
      <div className={showProjects ? '' : 'projects-route-content-hidden'}>
        <Suspense fallback={<ProjectsLoading />}>
          <Projects />
        </Suspense>
      </div>
      {!showProjects && <ProjectsLoading />}
    </div>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isProjectsPath = pathname.replace(/\/+$/, '') === '/projects'
  const navigate = useNavigate()
  const isNavigatingByScroll = useRef(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const navigateByScroll = (direction: -1 | 1) => {
    if (isNavigatingByScroll.current) return
    const currentIndex = pageRoutes.findIndex(route => route === pathname)
    const nextIndex = currentIndex + direction
    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= pageRoutes.length) return

    isNavigatingByScroll.current = true
    navigate(pageRoutes[nextIndex])
    window.setTimeout(() => {
      isNavigatingByScroll.current = false
    }, 800)
  }

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (event.deltaY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      navigateByScroll(1)
    } else if (event.deltaY < 0 && window.scrollY <= 0) {
      navigateByScroll(-1)
    }
  }

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    const target = event.target
    if (target instanceof Element && target.closest('a, button, input, textarea, select, [role="button"], .photo-wall-preview-trigger, .photo-preview-backdrop')) {
      touchStart.current = null
      return
    }
    const touch = event.touches[0]
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null
  }

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStart.current
    touchStart.current = null
    const touch = event.changedTouches[0]
    if (!start || !touch) return

    const deltaY = start.y - touch.clientY
    const deltaX = start.x - touch.clientX
    if (Math.abs(deltaY) < 65 || Math.abs(deltaY) < Math.abs(deltaX) * 1.25) return

    const atTop = window.scrollY <= 0
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    if (deltaY > 0 && atBottom) navigateByScroll(1)
    else if (deltaY < 0 && atTop) navigateByScroll(-1)
  }

  return (
    <div className="app-shell" onWheel={handleWheel} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <InvertingCursor />
      <ThemePicker />
      {pathname !== '/' && <Navbar />}
      <ScrollToTop />
      <Suspense fallback={isProjectsPath ? <ProjectsLoading /> : null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<ProjectsRoute />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      {pathname !== '/' && <Footer />}
    </div>
  )
}
