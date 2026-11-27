import type { KeyboardEvent } from 'react'

export function handleArrowKeyNavigation(event: KeyboardEvent<HTMLElement>) {
  const direction = ['ArrowDown', 'ArrowRight'].includes(event.key)
    ? 1
    : ['ArrowUp', 'ArrowLeft'].includes(event.key)
      ? -1
      : 0

  if (!direction) return

  const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]'))
  const currentIndex = links.findIndex(link => link === document.activeElement)
  if (currentIndex === -1 || links.length === 0) return

  event.preventDefault()
  links[(currentIndex + direction + links.length) % links.length].focus()
}
