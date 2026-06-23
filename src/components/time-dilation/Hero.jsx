function Hero({ onStartClick }) {
  return (
    <header className="relative w-full h-[92vh] min-h-[600px] flex items-center justify-center text-center px-6 bg-[#06070F] text-[#F2EFFA]">
      <div className="relative z-10 max-w-3xl">
        <div className="font-mono text-sm tracking-[0.3em] uppercase text-[#3DDCD0] mb-6">
          An Interactive Physics Demonstration
        </div>
        <h1 className="text-6xl md:text-8xl leading-[1.05] mb-6 font-bold">
          Time Dilation
          <br />
          <span className="text-[#B968F2]">Explorer</span>
        </h1>
        <p className="text-[#F2EFFA]/70 text-xl max-w-lg mx-auto mb-10">
          Learn, visualize, and experiment with the strangest true fact in
          physics: time itself runs slower the faster you move.
        </p>
        <button
          onClick={onStartClick}
          className="font-mono text-base tracking-wide uppercase px-8 py-4 rounded-full border border-[#3DDCD0] text-[#F2EFFA] hover:bg-[#3DDCD0]/10 transition-colors"
        >
          Start Exploring ↓
        </button>
      </div>
    </header>
  )
}

export default Hero