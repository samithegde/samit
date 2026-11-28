import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useFadeIn() {
  const location = useLocation()

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.fade-item'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    items.forEach((el, i) => {
      const delay = Number.parseFloat(el.dataset.delay ?? String(i * 0.07))
      el.style.setProperty('--fade-delay', `${Number.isFinite(delay) ? delay : 0}s`)
      el.classList.remove('shown')
    })

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('shown'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('shown')
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    items.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [location.pathname])
}
