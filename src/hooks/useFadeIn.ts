import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function useFadeIn() {
  const location = useLocation()

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.fade-item')
    items.forEach(el => {
      el.classList.remove('shown')
      void el.offsetWidth // force reflow
    })
    items.forEach((el, i) => {
      const delay = parseFloat(el.dataset.delay ?? String(i * 0.07))
      setTimeout(() => el.classList.add('shown'), delay * 1000)
    })
  }, [location.pathname])
}
