function Evidence() {
  const examples = [
    {
      title: 'GPS satellites',
      color: '#B968F2',
      text: `GPS satellites orbit at roughly 14,000 km/h and sit far enough
        from Earth that gravity's pull on time also shifts in their favor.
        Both effects combine to push their onboard clocks out of sync with
        clocks on the ground by about 38 microseconds a day. Uncorrected,
        that drift would throw off location calculations by several
        kilometers within hours. Engineers build the correction directly
        into the satellite software.`,
    },
    {
      title: 'Atomic clock flights',
      color: '#3DDCD0',
      text: `In 1971, physicists Joseph Hafele and Richard Keating flew
        cesium atomic clocks around the world on commercial jets, then
        compared them to a clock that stayed on the ground. The flown
        clocks came back reading a few hundred nanoseconds off, and the
        shift matched what relativity predicted. The experiment has since
        been repeated with more precise clocks and tighter agreement.`,
    },
    {
      title: 'Muons from the upper atmosphere',
      color: '#B968F2',
      text: `Muons are short-lived particles created when cosmic rays
        strike the atmosphere, and they normally decay in about two
        microseconds, which on paper isn't long enough to reach the
        ground. Yet detectors at sea level register them constantly. From
        our point of view, the muons are moving so fast that their
        internal clocks run slow, stretching their lifespan just enough
        to complete the trip.`,
    },
  ]

  return (
    <section className="w-full px-6 md:px-12 py-20 bg-[#06070F] text-[#F2EFFA]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-[#3DDCD0] mb-3">
          Real Evidence
        </div>
        <h2 className="text-3xl md:text-4xl mb-8 leading-tight font-bold">
          This has been measured, not just predicted
        </h2>

        <div className="space-y-10 text-[#F2EFFA]/85 text-base leading-relaxed">
          {examples.map((example) => (
            <div key={example.title}>
              <h3
                className="text-xl mb-2 font-bold"
                style={{ color: example.color }}
              >
                {example.title}
              </h3>
              <p>{example.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Evidence