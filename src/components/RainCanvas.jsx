import { useEffect, useRef } from 'react'

export default function RainCanvas() {
  const canvasRef = useRef(null)
  const rafRef    = useRef(null)
  const dropsRef  = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const initDrops = (w, h) => {
      dropsRef.current = Array.from({ length: 130 }, () => ({
        x:     Math.random() * w,
        y:     Math.random() * h,
        speed: 4 + Math.random() * 7,
        len:   10 + Math.random() * 22,
        op:    0.15 + Math.random() * 0.45,
      }))
    }

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      initDrops(canvas.width, canvas.height)
    }
    resize()

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dropsRef.current.forEach((d) => {
        ctx.strokeStyle = `rgba(0,255,224,${d.op})`
        ctx.lineWidth   = 0.5
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - d.len * 0.15, d.y + d.len)
        ctx.stroke()
        d.y += d.speed
        d.x -= d.speed * 0.15
        if (d.y > canvas.height + d.len) {
          d.y = -d.len
          d.x = Math.random() * canvas.width
        }
      })
      rafRef.current = requestAnimationFrame(draw)
    }

    // Only draw when tab is visible
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafRef.current)
      else rafRef.current = requestAnimationFrame(draw)
    }

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', resize)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        zIndex: 0, opacity: 0.18,
        pointerEvents: 'none',
      }}
    />
  )
}
