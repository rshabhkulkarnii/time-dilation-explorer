function Explanation() {
  return (
    <section className="px-6 md:px-12 py-20 bg-[#0B1021] text-[#F5F1E8]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-[#6FA8DC] mb-3">
          The Idea
        </div>
        <h2 className="text-3xl md:text-4xl mb-8 leading-tight font-bold">
          Why does moving fast slow down time?
        </h2>

        <div className="text-[#F5F1E8]/85 text-base leading-relaxed space-y-5">
          <p>
            Einstein's special relativity starts from one strange, simple
            rule: the speed of light is the same for everyone, no matter how
            fast they're moving. That sounds harmless, but it has a strange
            consequence.
          </p>
          <p>
            Imagine a clock made of light, a beam bouncing between two
            mirrors. If you watch that clock fly past you on a spaceship, the
            light has to travel a longer, diagonal path from your point of
            view, compared to someone standing still on the ship. Since the
            speed of light can't change, the only thing that can stretch is
            time itself. The moving clock, watched from outside, ticks
            slower.
          </p>
          <p>
            This isn't an illusion, and it isn't about the clock breaking. It
            is what time itself does for anything in motion: spaceships,
            satellites, muons, and people. The faster something moves
            relative to you, the slower its time passes from your point of
            view.
          </p>
          <p>
            The effect is invisible in daily life because it only becomes
            noticeable near the speed of light. A car, a jet, even the
            International Space Station, all drift by a few microseconds at
            most. But the simulation below lets you turn the dial all the
            way up.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Explanation