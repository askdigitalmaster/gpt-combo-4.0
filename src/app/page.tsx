import Link from 'next/link';

export default function Home() {
  return (
    <main className="gradient-bg min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>

      <nav className="absolute top-0 w-full p-8 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold gradient-text">Combo GPT-4.0</div>
        <div className="flex gap-8 items-center">
          <Link href="#features" className="text-gray-400 hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link>
          <button className="button-secondary">Sign In</button>
        </div>
      </nav>

      <div className="z-10 text-center px-4 max-w-4xl">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-sm font-medium text-purple-400 border border-purple-500/20">
          Unleash the Power of Triple AI
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight">
          Three Titans. <br />
          <span className="gradient-text">One Interface.</span>
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Experience the next generation of AI search and chat. Compare ChatGPT, Grok, and Gemini results side-by-side in real-time. Boost your productivity by 3x.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Link href="/chat">
            <button className="button-primary text-lg px-8 py-4">
              Get Started for Free
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </Link>
          <button className="button-secondary text-lg px-8 py-4">
            Watch Demo
          </button>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass p-8 rounded-2xl text-left hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-green-500/10 rounded-xl mb-6 flex items-center justify-center text-green-500">
              <span className="font-bold">GPT</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">ChatGPT-4o</h3>
            <p className="text-gray-400">The gold standard in conversation and reasoning.</p>
          </div>
          <div className="glass p-8 rounded-2xl text-left hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-white/10 rounded-xl mb-6 flex items-center justify-center text-white">
               <span className="font-bold">/</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Grok-2</h3>
            <p className="text-gray-400">Real-time data and witty, unfiltered responses.</p>
          </div>
          <div className="glass p-8 rounded-2xl text-left hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl mb-6 flex items-center justify-center text-blue-500">
              <span className="font-bold">G</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Gemini 1.5</h3>
            <p className="text-gray-400">Google's most capable model with massive context.</p>
          </div>
        </div>
      </div>

      <footer className="absolute bottom-8 text-gray-500 text-sm">
        © 2026 Combo GPT-4.0. All rights reserved.
      </footer>

      <style jsx>{`
        h1 {
          line-height: 1.1;
        }
      `}</style>
    </main>
  );
}
