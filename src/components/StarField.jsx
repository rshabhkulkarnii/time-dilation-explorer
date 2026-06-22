import { useRef, useEffect } from 'react'

function Starfield() {
  const canvasRef = useRef(null)
  const starsRef = useRef([])
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const STAR_COUNT = 90

    if (starsRef.current.length === 0) {
      starsRef.current = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 0.8 + 0.4,
        alpha: Math.random() * 0.15 + 0.12,
        driftSpeed: Math.random() * 0.004 + 0.002,
        driftAngle: Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      starsRef.current.forEach((star) => {
        star.x += Math.cos(star.driftAngle) * star.driftSpeed * 0.01
        star.y += Math.sin(star.driftAngle) * star.driftSpeed * 0.01
        if (star.x < 0) star.x += 1
        if (star.x > 1) star.x -= 1
        if (star.y < 0) star.y += 1
        if (star.y > 1) star.y -= 1

        ctx.beginPath()
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(242,239,250,${star.alpha})`
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  )
}

export default Starfield