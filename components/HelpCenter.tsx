
import React from 'react';

interface HelpCenterProps {
  onBack?: () => void;
}

const HelpCenter: React.FC<HelpCenterProps> = ({ onBack }) => {
  const categories = [
    {
      title: "Voice Generation",
      icon: "🎙️",
      topics: ["Studio Basics", "Language Support", "Voice Styles"]
    },
    {
      title: "Cinema Veo",
      icon: "🎬",
      topics: ["Animation Guides", "Resolution Settings", "Aspect Ratios"]
    },
    {
      title: "Billing & Coins",
      icon: "💰",
      topics: ["Coin Packages", "Admin Activation", "Refund Policy"]
    },
    {
      title: "Ecosystem",
      icon: "🌐",
      topics: ["Google AI Studio", "Gemini Integration", "ChatGPT Comparison"]
    }
  ];

  const handleExternalHelp = () => {
    window.open('https://sukoonbase.42web.io/?i=1#_', '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="mb-8 flex items-center justify-between">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Home
          </button>
        )}
        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span>System Status: Online</span>
        </div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-6xl font-outfit font-black mb-4 italic tracking-tighter">SUPPORT PORTAL</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Master the Mega AI ecosystem powered by <span className="text-blue-400 font-bold">Gemini</span>, 
          <span className="text-indigo-400 font-bold ml-1">Google AI Studio</span>, and 
          <span className="text-green-400 font-bold ml-1">ChatGPT</span> protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {categories.map((cat, i) => (
          <div key={i} className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-blue-500/30 transition-all group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
            <h3 className="text-lg font-black uppercase tracking-tight mb-4 text-white italic">{cat.title}</h3>
            <ul className="space-y-2">
              {cat.topics.map(topic => (
                <li key={topic} className="text-sm text-slate-500 hover:text-blue-400 cursor-pointer transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="glass p-12 rounded-[3.5rem] bg-gradient-to-br from-blue-600/10 via-slate-900 to-indigo-600/10 border-blue-500/20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
        </div>
        
        <h3 className="text-3xl font-black mb-6 italic tracking-tighter text-white">DEEP KNOWLEDGE BASE</h3>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Access our external sukoonbase documentation for advanced troubleshooting, 
          custom API implementation, and master-level creative workflows.
        </p>
        
        <button 
          onClick={handleExternalHelp}
          className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10"
        >
          Open SukoonBase docs
        </button>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-6 border-r border-white/5">
          <p className="text-[10px] font-bold text-slate-600 uppercase mb-2">Technical Support</p>
          <p className="text-slate-300 font-bold">dev-ops@mega-ai.com</p>
        </div>
        <div className="text-center p-6 border-r border-white/5">
          <p className="text-[10px] font-bold text-slate-600 uppercase mb-2">Live Chat</p>
          <p className="text-slate-300 font-bold">Average Wait: 2m</p>
        </div>
        <div className="text-center p-6">
          <p className="text-[10px] font-bold text-slate-600 uppercase mb-2">Community</p>
          <p className="text-slate-300 font-bold">Discord / Slack</p>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
