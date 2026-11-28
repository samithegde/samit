import { useEffect, useRef, useState } from 'react'

export default function InvertingCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const overTextFieldRef = useRef(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isOverTextField, setIsOverTextField] = useState(false)

  useEffect(() => {
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let hasPosition = false
    let animationFrame = 0

    const animate = () => {
      animationFrame = 0
      const cursor = cursorRef.current
      if (!cursor) return

      if (!hasPosition) {
        currentX = targetX
        currentY = targetY
        hasPosition = true
      } else {
        currentX += (targetX - currentX) * 0.28
        currentY += (targetY - currentY) * 0.28
      }

      cursor.style.left = `${currentX}px`
      cursor.style.top = `${currentY}px`

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        currentX = targetX
        currentY = targetY
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      const target = document.elementFromPoint(e.clientX, e.clientY)
      const overTextField = target instanceof Element && Boolean(target.closest('input, textarea, [contenteditable="true"]'))
      if (overTextField !== overTextFieldRef.current) {
        overTextFieldRef.current = overTextField
        setIsOverTextField(overTextField)
      }
      setIsVisible(true)
      if (!animationFrame) animationFrame = requestAnimationFrame(animate)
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
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className={`glass-cursor${isOverTextField ? ' is-text-field' : ''}`}
      style={{
        opacity: isVisible ? 1 : 0,
      }}
    />
  )
}
