import { useEffect, useRef } from 'react'

const GLYPHS = ['✦','✧','❖','◆','◇','❧','☙','✿','❀','✺','❋','✜','✛','✝','☩','⊕','✵','✶']

export default function WingBackground() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('span')
      el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      el.style.left     = Math.random() * 100 + 'vw'
      el.style.fontSize = (16 + Math.random() * 20) + 'px'
      const dur         = 12 + Math.random() * 20
      el.style.animation      = `drift ${dur}s linear infinite`
      el.style.animationDelay = (Math.random() * dur) + 's'
      container.appendChild(el)
    }
  }, [])

  return <div className="bg-wings" ref={ref} aria-hidden="true" />
}
