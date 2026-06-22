function ResearchPapers() {
  const papers = [
    {
      title: 'Around-the-World Atomic Clocks: Predicted Relativistic Time Gains',
      authors: 'J. C. Hafele & R. E. Keating, Science (1972)',
      why: `The original paper laying out the predicted time shift before
        the experiment confirmed it. It's the theoretical half of the
        famous flying-clocks test.`,
      url: 'https://www.science.org/doi/10.1126/science.177.4044.166',
    },
    {
      title: 'Around-the-World Atomic Clocks: Observed Relativistic Time Gains',
      authors: 'J. C. Hafele & R. E. Keating, Science (1972)',
      why: `The companion paper reporting what the clocks actually showed
        after the flights, matching the prediction closely.`,
      url: 'https://www.science.org/doi/10.1126/science.177.4044.168',
    },
    {
      title: 'Relativity in the Global Positioning System',
      authors: 'Neil Ashby, Living Reviews in Relativity (2003)',
      why: `A detailed explanation of why GPS would fail without
        relativistic corrections, written for readers who want the full
        engineering picture.`,
      url: 'https://link.springer.com/article/10.12942/lrr-2003-1',
    },
  ]

  return (
    <section className="w-full px-6 md:px-12 py-20 bg-[#0D0E1C] text-[#F2EFFA]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-[#3DDCD0] mb-3">
          Go to the Source
        </div>
        <h2 className="text-3xl md:text-4xl mb-8 leading-tight font-bold">
          Original research
        </h2>

        <div className="space-y-6">
          {papers.map((paper) => (
            <a
              key={paper.title}
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[#F2EFFA]/10 p-6 hover:border-[#3DDCD0]/50 hover:bg-[#3DDCD0]/5 transition-colors group"
            >
              <div className="text-lg mb-1 font-bold group-hover:text-[#3DDCD0]">
                {paper.title}
              </div>
              <div className="font-mono text-xs text-[#F2EFFA]/50 mb-3">
                {paper.authors}
              </div>
              <p className="text-sm text-[#F2EFFA]/70">{paper.why}</p>
              <div className="font-mono text-xs text-[#3DDCD0] mt-3">
                Read the paper →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ResearchPapers