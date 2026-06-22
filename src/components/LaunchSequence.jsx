import { useEffect, useState, useRef } from 'react'
import AgingFigure from './AgingFigure'
import FlippingCalendar from './FlippingCalender'

function ShipTrail({ progress }) {
  const width = 280
  const x = progress * (width - 30)
  return (
    <svg width={width} height="40" viewBox={`0 0 ${width} 40`} aria-hidden="true" className="mx-auto block">
      <line x1={0} y1={20} x2={x} y2={20} stroke="#3DDCD0" strokeWidth="1.5" opacity="0.25" strokeDasharray="2 4" />
      <polygon
        points={`${x + 22},20 ${x},12 ${x + 6},20 ${x},28`}
        fill="#3DDCD0"
      />
    </svg>
  )
}

function LaunchSequence({ earthYears, shipYears, startingAge = 20, onComplete }) {
  const [displayEarth, setDisplayEarth] = useState(0)
  const [displayShip, setDisplayShip] = useState(0)
  const [progress, setProgress] = useState(0)
  const startRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const DURATION = 8000

    const tick = (ts) => {
      if (startRef.current == null) startRef.current = ts
      const elapsed = ts - startRef.current
      const rawProgress = Math.min(elapsed / DURATION, 1)
      const eased = 1 - Math.pow(1 - rawProgress, 1.6)

      setDisplayEarth(earthYears * eased)
      setDisplayShip(shipYears * eased)
      setProgress(rawProgress)

      if (rawProgress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        onComplete && onComplete()
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      startRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earthYears, shipYears])

  const isDone = progress >= 1
  const ageGap = earthYears - shipYears

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#06070F]/95 rounded-2xl px-6">
      <ShipTrail progress={progress} />

      <div className="grid grid-cols-2 gap-10 max-w-xl w-full px-8 mt-4">
        <div className="text-center">
          <div className="font-mono text-sm uppercase tracking-wide text-[#B968F2] mb-3">
            You
          </div>
          <div className="flex justify-center gap-3 mb-3">
            <AgingFigure color="#B968F2" yearsElapsed={displayEarth} />
            <FlippingCalendar color="#B968F2" yearsElapsed={displayEarth} />
          </div>
          <div className="text-5xl font-bold tabular-nums">
            {(startingAge + displayEarth).toFixed(0)}
          </div>
          <div className="text-sm text-[#F2EFFA]/50 mt-2">years old</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-sm uppercase tracking-wide text-[#3DDCD0] mb-3">
            Your Twin
          </div>
          <div className="flex justify-center gap-3 mb-3">
            <AgingFigure color="#3DDCD0" yearsElapsed={displayShip} />
            <FlippingCalendar color="#3DDCD0" yearsElapsed={displayShip} />
          </div>
          <div className="text-5xl font-bold tabular-nums">
            {(startingAge + displayShip).toFixed(1)}
          </div>
          <div className="text-sm text-[#F2EFFA]/50 mt-2">years old</div>
        </div>
      </div>

      {isDone && (
        <p className="text-center text-lg mt-8 max-w-md px-6">
          Your twin returns{' '}
          <span className="font-bold text-[#FF7A5C]">
            {ageGap < 0.1 ? ageGap.toFixed(3) : ageGap.toFixed(1)} years younger
          </span>{' '}
          than you.
        </p>
      )}
    </div>
  )
}

export default LaunchSequence