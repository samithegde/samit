import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef, type WheelEvent as ReactWheelEvent } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import InvertingCursor from './components/InvertingCursor'
import ThemePicker from './components/ThemePicker'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

const pageRoutes = ['/', '/about', '/projects', '/blog', '/contact']

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isNavigatingByWheel = useRef(false)

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (isNavigatingByWheel.current || event.deltaY === 0) return

    const currentIndex = pageRoutes.findIndex((route) => route === pathname)
    const direction = event.deltaY > 0 ? 1 : -1
    const nextIndex = currentIndex + direction
    const atTop = window.scrollY <= 0
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= pageRoutes.length) return
    if ((direction > 0 && !atBottom) || (direction < 0 && !atTop)) return

    isNavigatingByWheel.current = true
    navigate(pageRoutes[nextIndex])
    window.setTimeout(() => {
      isNavigatingByWheel.current = false
    }, 800)
  }

  return (
    <div className="app-shell" onWheel={handleWheel}>
      <InvertingCursor />
      <ThemePicker />
      {pathname !== '/' && <Navbar />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {pathname !== '/' && <Footer />}
    </div>
  )
}
