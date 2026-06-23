import { useState } from 'react'
import ClockFace from './ClockFace'
import LaunchSequence from './LaunchSequence'
import AgingFigure from './AgingFigure'

function gammaFor(vFraction) {
  const v2 = vFraction * vFraction
  const denom = Math.sqrt(Math.max(1 - v2, 1e-12))
  return 1 / denom
}

function Simulation() {
  const [velocity, setVelocity] = useState(0.5)
  const [isLaunching, setIsLaunching] = useState(false)

  const gamma = gammaFor(velocity)
  const startingAge = 20
  const earthYears = 10
  const shipYears = earthYears / gamma
  const ageGap = earthYears - shipYears
  const percentC = (velocity * 100).toFixed(velocity > 0.98 ? 2 : 1)
  const shipSpeedMultiplier = 1 / gamma

  const handleSlider = (e) => {
    setVelocity(Number(e.target.value))
  }

  const handleLaunch = () => {
    setIsLaunching(true)
  }

  const handleLaunchComplete = () => {
    setIsLaunching(false)
  }

  return (
    <section id="simulation" className="px-6 md:px-12 py-24 bg-[#0D0E1C] text-[#F2EFFA]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-sm tracking-[0.25em] uppercase text-[#3DDCD0] mb-4">
          Try It Yourself
        </div>
        <h2 className="text-4xl md:text-5xl mb-10 leading-tight font-bold">
          Send your twin to near light speed
        </h2>
        <p className="text-[#F2EFFA]/70 text-lg mb-12 max-w-3xl">
          You and your twin are both 20. You stay on Earth. Your twin
          boards a ship and travels near the speed of light. Drag the
          slider to choose how fast, then launch the ship and see how much
          younger they come back.
        </p>

        <div className="relative rounded-2xl border border-[#F2EFFA]/10 bg-[#06070F]/60 p-8 md:p-14 overflow-hidden">
          {/* <Starfield /> */}

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-24 mb-12">
              <div className="flex flex-col items-center gap-4">
                <ClockFace
                  label="You"
                  sublabel="Stay on Earth"
                  color="#B968F2"
                  speedMultiplier={1}
                />
                <AgingFigure color="#B968F2" yearsElapsed={earthYears} size={44} />
                <div className="font-mono text-xs text-[#F2EFFA]/50">
                  Age {startingAge} → <span className="text-[#B968F2] font-bold">{(startingAge + earthYears).toFixed(0)}</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4">
                <ClockFace
                  label="Your Twin"
                  sublabel={`Travels at ${percentC}% c`}
                  color="#3DDCD0"
                  speedMultiplier={shipSpeedMultiplier}
                  accentGlow={velocity > 0.9}
                  glowColor="#FF7A5C"
                />
                <AgingFigure color="#3DDCD0" yearsElapsed={shipYears} size={44} />
                <div className="font-mono text-xs text-[#F2EFFA]/50">
                  Age {startingAge} → <span className="text-[#3DDCD0] font-bold">{(startingAge + shipYears).toFixed(1)}</span>
                </div>
              </div>
            </div>

            <div className="max-w-xl mx-auto mb-10">
              <div className="flex justify-between font-mono text-sm text-[#F2EFFA]/60 mb-3">
                <span>0% c</span>
                <span>Velocity</span>
                <span>99.99% c</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.9999"
                step="0.0001"
                value={velocity}
                onChange={handleSlider}
                disabled={isLaunching}
                className="w-full"
                aria-label="Velocity as a fraction of the speed of light"
              />
              <div className="text-center font-mono text-3xl mt-5">
                {percentC}% <span className="text-[#F2EFFA]/50 text-xl">of light speed</span>
              </div>
            </div>

            <div className="flex justify-center mb-10">
              <button
                onClick={handleLaunch}
                disabled={isLaunching}
                className="font-mono text-sm tracking-wide uppercase px-8 py-4 rounded-full bg-[#3DDCD0] text-[#06070F] font-bold hover:bg-[#3DDCD0]/80 transition-colors disabled:opacity-50"
              >
                {isLaunching ? 'Launching…' : 'Launch Your Twin →'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 max-w-xl mx-auto mb-6">
              <div className="rounded-xl bg-[#B968F2]/10 border border-[#B968F2]/30 p-6 text-center">
                <div className="font-mono text-sm uppercase tracking-wide text-[#B968F2] mb-3">
                  Your Time
                </div>
                <div className="text-4xl font-bold">{earthYears.toFixed(1)}</div>
                <div className="text-sm text-[#F2EFFA]/50 mt-1">years pass for you</div>
              </div>
              <div className="rounded-xl bg-[#3DDCD0]/10 border border-[#3DDCD0]/30 p-6 text-center">
                <div className="font-mono text-sm uppercase tracking-wide text-[#3DDCD0] mb-3">
                  Twin's Time
                </div>
                <div className="text-4xl font-bold">
                  {shipYears < 0.01 ? shipYears.toExponential(2) : shipYears.toFixed(2)}
                </div>
                <div className="text-sm text-[#F2EFFA]/50 mt-1">years pass for them</div>
              </div>
            </div>

            <div className="max-w-xl mx-auto rounded-xl border border-[#FF7A5C]/30 bg-[#FF7A5C]/5 p-6 text-center mb-6">
              <div className="font-mono text-xs uppercase tracking-wide text-[#FF7A5C] mb-2">
                Journey Outcome
              </div>
              <p className="text-lg">
                Your twin returns{' '}
                <span className="font-bold text-[#FF7A5C]">
                  {ageGap < 0.1 ? ageGap.toFixed(3) : ageGap.toFixed(1)} years younger
                </span>{' '}
                than you.
              </p>
            </div>

            <p className="text-center font-mono text-sm text-[#F2EFFA]/40">
              γ (Lorentz factor) = {gamma < 1000 ? gamma.toFixed(3) : gamma.toExponential(2)}
            </p>
          </div>

          {isLaunching && (
            <LaunchSequence
              earthYears={earthYears}
              shipYears={shipYears}
              startingAge={startingAge}
              onComplete={handleLaunchComplete}
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Simulation