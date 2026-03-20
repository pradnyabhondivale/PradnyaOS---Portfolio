import { useCallback } from 'react'
export function useRipple() {
  const ripple = useCallback((e) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2
    const span = document.createElement('span')
    span.className = 'ripple-el'
    span.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`
    el.style.position = 'relative'
    el.style.overflow = 'hidden'
    el.appendChild(span)
    setTimeout(() => span.remove(), 600)
  }, [])
  return ripple
}
