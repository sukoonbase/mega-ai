
import React from 'react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Powered by Gemini AI 2.5</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-outfit font-extrabold mb-6 tracking-tight leading-tight">
          Create Human-Like <br />
          <span className="gradient-text italic">Voices in Seconds</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          The most realistic AI text-to-speech platform ever built. 
          Perfect for content creators, marketers, and developers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2"
          >
            <span>Start Creating</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold text-lg transition-all">
            Watch Demo
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 transition-all">
          <span className="font-outfit font-black text-xl tracking-tighter">TECHRUNCH</span>
          <span className="font-outfit font-black text-xl tracking-tighter">Forbes</span>
          <span className="font-outfit font-black text-xl tracking-tighter">WIRED</span>
          <span className="font-outfit font-black text-xl tracking-tighter">FastCompany</span>
          <div className="h-4 w-px bg-white/10 hidden md:block"></div>
          <span className="font-outfit font-black text-xl tracking-tighter bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Google AI Studio</span>
          <span className="font-outfit font-black text-xl tracking-tighter text-white">ChatGPT</span>
          <span className="font-outfit font-black text-xl tracking-tighter text-blue-400">Gemini</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
