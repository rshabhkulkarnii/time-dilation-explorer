function RelatedTopics() {
  const topics = [
    'General Relativity',
    'Black Holes',
    'Gravitational Lensing',
    'Quantum Tunneling',
    'Gravitational Waves',
  ]

  return (
    <section className="w-full px-6 md:px-12 py-20 bg-[#0D0E1C] text-[#F2EFFA]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-[#3DDCD0] mb-3">
          Keep Exploring
        </div>
        <h2 className="text-3xl md:text-4xl mb-8 leading-tight font-bold">
          Related ideas
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div
              key={topic}
              className="rounded-xl border border-[#F2EFFA]/10 px-4 py-5 text-center text-sm text-[#F2EFFA]/70"
            >
              {topic}
              <div className="font-mono text-[10px] text-[#F2EFFA]/30 mt-2 uppercase tracking-wide">
                Coming soon
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RelatedTopics