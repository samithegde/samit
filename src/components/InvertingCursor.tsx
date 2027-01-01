import { useEffect, useRef, useState } from 'react'

type CursorMode = 'default' | 'link' | 'button' | 'text-field' | 'control' | 'draggable'

export default function InvertingCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorModeRef = useRef<CursorMode>('default')
  const [isVisible, setIsVisible] = useState(false)
  const [cursorMode, setCursorMode] = useState<CursorMode>('default')
  const [isPressed, setIsPressed] = useState(false)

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
        const followSpeed = cursorModeRef.current === 'default' ? 0.28 : 0.48
        currentX += (targetX - currentX) * followSpeed
        currentY += (targetY - currentY) * followSpeed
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

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      targetX = e.clientX
      targetY = e.clientY
      const target = document.elementFromPoint(e.clientX, e.clientY)
      let nextMode: CursorMode = 'default'

      if (target instanceof Element) {
        if (target.closest('textarea, [contenteditable="true"], input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]):not([type="image"])')) {
          nextMode = 'text-field'
        } else if (target.closest('.photo-preview-figure, .hero-name > span, [data-cursor="drag"]')) {
          nextMode = 'draggable'
        } else if (target.closest('a, [role="link"]')) {
          nextMode = 'link'
        } else if (target.closest('button, [role="button"]')) {
          nextMode = 'button'
        } else if (target.closest('select, input[type="range"], input[type="checkbox"], input[type="radio"], input[type="color"], input[type="file"], input[type="button"], input[type="submit"], input[type="reset"], input[type="image"], label[for], summary')) {
          nextMode = 'control'
        }
      }

      if (nextMode !== cursorModeRef.current) {
        cursorModeRef.current = nextMode
        setCursorMode(nextMode)
      }
      setIsVisible(true)
      if (!animationFrame) animationFrame = requestAnimationFrame(animate)
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' && e.button === 0) setIsPressed(true)
    }
    const handlePointerUp = () => setIsPressed(false)
    const handleMouseLeave = () => {
      setIsVisible(false)
      setIsPressed(false)
    }
    const handleMouseEnter = () => setIsVisible(true)

    document.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('pointerup', handlePointerUp)
    document.addEventListener('pointercancel', handlePointerUp)
    document.body.addEventListener('mouseleave', handleMouseLeave)
    document.body.addEventListener('mouseenter', handleMouseEnter)
    window.addEventListener('blur', handleMouseLeave)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('pointercancel', handlePointerUp)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
      window.removeEventListener('blur', handleMouseLeave)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className={`glass-cursor${cursorMode === 'default' ? '' : ` is-${cursorMode}`}${isPressed ? ' is-pressed' : ''}`}
      style={{
        opacity: isVisible ? 1 : 0,
      }}
    />
  )
}
