import Hero from '../components/time-dilation/Hero'
import Explanation from '../components/time-dilation/Explanation'
import Simulation from '../components/time-dilation/Simulation'
import Evidence from '../components/time-dilation/Evidence'
import ResearchPapers from '../components/time-dilation/ResearchPapers'
import RelatedTopics from '../components/time-dilation/RelatedTopics'

function OpenQuestions() {
  return (
    <section className="px-6 md:px-12 py-24 bg-[#06070F] text-[#F2EFFA]">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-sm tracking-[0.25em] uppercase text-[#3DDCD0] mb-4">
          Still Unknown
        </div>
        <h2 className="text-4xl md:text-5xl mb-10 leading-tight font-bold">
          What scientists are still investigating
        </h2>
        <div className="text-[#F2EFFA]/85 text-lg leading-relaxed space-y-6 max-w-3xl">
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
          <p className="text-[#F2EFFA]/50 text-base">
            This section sits apart from the evidence above on purpose:
            everything earlier in this page is settled, measured science.
            What's listed here is active research, not yet resolved.
          </p>
        </div>
      </div>
    </section>
  )
}

function TimeDilationPage() {
  const handleStartClick = () => {
    document.getElementById('simulation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <Hero onStartClick={handleStartClick} />
      <Explanation />
      <Simulation />
      <Evidence />
      <OpenQuestions />
      <ResearchPapers />
      <RelatedTopics />
    </div>
  )
}

export default TimeDilationPage