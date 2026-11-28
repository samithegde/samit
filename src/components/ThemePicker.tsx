import { useEffect, useRef, useState } from 'react'

const themes = [
  { id: 'current', label: 'Current', colors: ['#f5f5f5', '#171717'] },
  { id: 'dark', label: 'Dark mode', colors: ['#151a1c', '#53d8df'] },
  { id: 'cyan-sun', label: 'Cyan + orange-yellow', colors: ['#effbfa', '#21b7c0', '#f0a51d'] },
  { id: 'pink', label: 'Pink + white', colors: ['#fff9fc', '#e88bb1'] },
] as const

type ThemeId = (typeof themes)[number]['id']
const storageKey = 'samit-portfolio-theme'

function getSavedTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return themes.find(theme => theme.id === saved)?.id ?? 'current'
  } catch {
    return 'current'
  }
}

export default function ThemePicker() {
  const [theme, setTheme] = useState<ThemeId>(getSavedTheme)
  const [isOpen, setIsOpen] = useState(false)
  const pickerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'current') root.removeAttribute('data-theme')
    else root.dataset.theme = theme

    try {
      window.localStorage.setItem(storageKey, theme)
    } catch {
      // Keep the selected theme active for this session when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <div className="theme-picker" ref={pickerRef}>
      {isOpen && (
        <div className="theme-menu" role="menu" aria-label="Choose a color theme">
          <p className="theme-menu-title">Color theme</p>
          {themes.map(option => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={theme === option.id}
              className={`theme-option${theme === option.id ? ' is-selected' : ''}`}
              onClick={() => {
                setTheme(option.id)
                setIsOpen(false)
              }}
            >
              <span className="theme-swatches" aria-hidden="true">
                {option.colors.map(color => <i key={color} style={{ backgroundColor: color }} />)}
              </span>
              <span>{option.label}</span>
              {theme === option.id && <span className="theme-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        className="theme-toggle"
        aria-label="Choose color theme"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(open => !open)}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M10 2.4a7.6 7.6 0 1 0 0 15.2h1.1c1.1 0 1.8-1.1 1.3-2.1-.4-.8.2-1.7 1.1-1.7H15a2.6 2.6 0 0 0 2.6-2.6A8.8 8.8 0 0 0 10 2.4Z" />
          <circle cx="6.4" cy="8" r=".8" />
          <circle cx="9.5" cy="5.8" r=".8" />
          <circle cx="13" cy="7" r=".8" />
        </svg>
        <span>Theme</span>
      </button>
    </div>
  )
}
