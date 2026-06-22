import Hero from './components/Hero'
import Explanation from './components/Explaination'
import Simulation from './components/Simulation'
import Evidence from './components/Evidence'
import ResearchPapers from './components/ResearchPapers'
import RelatedTopics from './components/RelatedTopics'
import Starfield from './components/StarField'

function OpenQuestions() {
  return (
    <section className="w-full px-6 md:px-12 py-20 bg-[#06070F] text-[#F2EFFA]">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-[#3DDCD0] mb-3">
          Still Unknown
        </div>
        <h2 className="text-3xl md:text-4xl mb-8 leading-tight font-bold">
          What scientists are still investigating
        </h2>
        <div className="text-[#F2EFFA]/85 text-base leading-relaxed space-y-5">
          <p>
            Time dilation from speed and gravity is well established, but
            physicists are still probing its edges. One open question is how
            relativity meshes with quantum mechanics at extremely small
            scales, where the smooth, predictable spacetime of relativity
            and the probabilistic behavior of quantum particles don't yet
            fit into one consistent theory.
          </p>
          <p>
            Researchers also continue refining ultra-precise atomic clocks,
            partly to test relativity even more stringently, and partly
            because those same clocks are now sensitive enough to detect
            time dilation from height differences of less than a meter.
          </p>
          <p className="text-[#F2EFFA]/50 text-sm">
            This section sits apart from the evidence above on purpose:
            everything earlier in this page is settled, measured science.
            What's listed here is active research, not yet resolved.
          </p>
        </div>
      </div>
    </section>
  )
}

function App() {
  const handleStartClick = () => {
    document.getElementById('simulation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="w-full">
      <Starfield />
      <Hero onStartClick={handleStartClick} />
      <Explanation />
      <Simulation />
      <Evidence />
      <ResearchPapers />
      <OpenQuestions />
      <RelatedTopics />
    </div>
  )
}

export default App