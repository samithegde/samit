import { useEffect, useState } from 'react'

export default function InvertingCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    document.addEventListener('mousemove', handleMouseMove)
    document.body.addEventListener('mouseleave', handleMouseLeave)
    document.body.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [])

  return (
    <div
      className="inverting-cursor"
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99999,
        transform: 'translate(-50%, -50%)',
        mixBlendMode: 'difference',
        background: '#ffffff',
        boxShadow: '0 0 8px 2px rgba(255,255,255,0.3)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.2s ease',
      }}
    />
  )
}