import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { handleArrowKeyNavigation } from '../utils/arrowKeyNavigation'

const links = [
  { to: '/',         label: 'Home'     },
  { to: '/about',    label: 'About'    },
  { to: '/projects', label: 'Projects' },
  { to: '/blog',     label: 'Blog'     },
  { to: '/contact',  label: 'Contact'  },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header-inner">

        {/* Logo */}
        <NavLink to="/" className="site-brand">
          <span className="wing" style={{ fontSize: 14, color: 'var(--tan)' }}>ò</span>
          <span className="site-logo" role="img" aria-label="logo" />
        </NavLink>

        {/* Desktop nav */}
        <nav className="desktop-nav" onKeyDown={handleArrowKeyNavigation} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(o => !o)}
          className="mobile-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="wing">✉</span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav aria-label="Mobile navigation" onKeyDown={handleArrowKeyNavigation} className="mobile-nav">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
