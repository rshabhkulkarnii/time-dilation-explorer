import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div className="min-h-screen bg-[#06070F] text-[#F2EFFA] flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <div className="font-mono text-sm tracking-[0.3em] uppercase text-[#3DDCD0] mb-6">
          Interactive Science Explorers
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-10">
          Pick a Topic
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to="/time-dilation"
            className="block rounded-xl border border-[#F2EFFA]/10 p-8 hover:border-[#B968F2]/50 hover:bg-[#B968F2]/5 transition-colors"
          >
            <div className="text-xl font-bold mb-2">Time Dilation</div>
            <div className="text-sm text-[#F2EFFA]/60">
              Watch a twin age slower near light speed
            </div>
          </Link>
          <div className="block rounded-xl border border-[#F2EFFA]/10 p-8 opacity-40">
            <div className="text-xl font-bold mb-2">Black Holes</div>
            <div className="text-sm text-[#F2EFFA]/60">Coming soon</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage