import { useEffect, useRef } from 'react'

export function useCursor() {
  const cursorRef = useRef(null)
  const dotRef    = useRef(null)
  const posRef    = useRef({ mx: 0, my: 0, cx: 0, cy: 0 })
  const rafRef    = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot    = dotRef.current
    if (!cursor || !dot) return

    const onMove = (e) => {
      posRef.current.mx = e.clientX
      posRef.current.my = e.clientY
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }

    const animate = () => {
      const p = posRef.current
      p.cx += (p.mx - p.cx) * 0.12
      p.cy += (p.my - p.cy) * 0.12
      cursor.style.left = p.cx + 'px'
      cursor.style.top  = p.cy + 'px'
      rafRef.current = requestAnimationFrame(animate)
    }

    const onEnter = () => {
      cursor.style.width       = '36px'
      cursor.style.height      = '36px'
      cursor.style.borderColor = '#ff2d55'
    }
    const onLeave = () => {
      cursor.style.width       = '16px'
      cursor.style.height      = '16px'
      cursor.style.borderColor = '#00ffe0'
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { cursorRef, dotRef }
}
