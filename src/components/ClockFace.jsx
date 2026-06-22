import { useRef, useEffect } from 'react'

function ClockFace({ label, sublabel, color, speedMultiplier, accentGlow }) {
  const canvasRef = useRef(null)
  const angleRef = useRef(0)
  const rafRef = useRef(null)
  const lastTsRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const size = 200
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = size + 'px'
    canvas.style.height = size + 'px'
    ctx.scale(dpr, dpr)

    const draw = (ts) => {
      if (lastTsRef.current == null) lastTsRef.current = ts
      const dt = (ts - lastTsRef.current) / 1000
      lastTsRef.current = ts

      const baseRate = (Math.PI * 2) / 6
      angleRef.current += baseRate * speedMultiplier * dt

      const r = size / 2
      ctx.clearRect(0, 0, size, size)

      ctx.beginPath()
      ctx.arc(r, r, r - 6, 0, Math.PI * 2)
      ctx.strokeStyle = color
      ctx.globalAlpha = 0.35
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.globalAlpha = 1

      if (accentGlow) {
        ctx.save()
        ctx.shadowColor = color
        ctx.shadowBlur = 18
        ctx.beginPath()
        ctx.arc(r, r, r - 6, 0, Math.PI * 2)
        ctx.strokeStyle = color
        ctx.lineWidth = 1.5
        ctx.globalAlpha = 0.6
        ctx.stroke()
        ctx.restore()
      }

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        const inner = r - 16
        const outer = r - 10
        ctx.beginPath()
        ctx.moveTo(r + Math.cos(a) * inner, r + Math.sin(a) * inner)
        ctx.lineTo(r + Math.cos(a) * outer, r + Math.sin(a) * outer)
        ctx.strokeStyle = '#F2EFFA'
        ctx.globalAlpha = 0.25
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      const handLen = r - 28
      const a = angleRef.current - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(r, r)
      ctx.lineTo(r + Math.cos(a) * handLen, r + Math.sin(a) * handLen)
      ctx.strokeStyle = color
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(r, r, 4, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lastTsRef.current = null
    }
  }, [speedMultiplier, color, accentGlow])

  return (
    <div className="flex flex-col items-center gap-3">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="text-center">
        <div className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color }}>
          {label}
        </div>
        <div className="text-[#F2EFFA]/60 text-xs mt-1">{sublabel}</div>
      </div>
    </div>
  )
}

export default ClockFace