import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WingBackground from './components/WingBackground'
import InvertingCursor from './components/InvertingCursor'
import PageLoadGlyphs from './components/PageLoadGlyphs'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  const [isPageVisible, setIsPageVisible] = useState(false)

  useEffect(() => {
    // Start with page hidden
    setIsPageVisible(false)
  }, [location.pathname])

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <InvertingCursor />
      <PageLoadGlyphs duration={1000} onComplete={() => setIsPageVisible(true)} />
      <WingBackground />
      <Navbar />
      <ScrollToTop />
      <main 
        style={{ 
          position: 'relative', 
          zIndex: 1,
          opacity: isPageVisible ? 1 : 0,
          transform: isPageVisible ? 'none' : 'translateY(14px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog"     element={<Blog />} />
          <Route path="/contact"  element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}