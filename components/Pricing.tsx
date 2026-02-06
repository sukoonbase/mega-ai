
import React from 'react';
import { PLANS } from '../constants';
import { PlanType } from '../types';

interface PricingProps {
  currentPlan: PlanType;
  onSelectPlan: (id: PlanType) => void;
  onBack?: () => void;
}

const Pricing: React.FC<PricingProps> = ({ currentPlan, onSelectPlan, onBack }) => {
  const handleSupportRedirect = () => {
    window.open('https://snapchat.com/add/mega_ai_ops', '_blank');
  };

  return (
    <section className="animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto mb-8">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back
          </button>
        )}
      </div>

      <div className="text-center mb-16">
        <h2 className="text-5xl font-outfit font-black mb-4 italic tracking-tighter uppercase">MEGA AI TIERS</h2>
        <p className="text-slate-400 font-medium">Membership verified via secure SnapID protocol.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {PLANS.filter(p => !['Ultra', 'Enterprise'].includes(p.id)).map((plan) => (
          <div 
            key={plan.id}
            className={`glass p-10 rounded-[2.5rem] border transition-all relative flex flex-col ${
              currentPlan === plan.id ? 'border-blue-500 shadow-xl' : 'border-white/5 hover:border-blue-500/20'
            }`}
          >
            <h3 className="text-2xl font-black mb-1 uppercase italic tracking-tighter">{plan.name}</h3>
            <div className="flex items-baseline space-x-1 mb-8">
              <span className="text-4xl font-black">${plan.price}</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map(f => (
                <li key={f} className="flex items-center space-x-3 text-slate-400 text-sm font-medium">
                  <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => plan.id === 'Free' ? onSelectPlan('Free') : handleSupportRedirect()}
              className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-widest text-[10px] transition-all ${
                currentPlan === plan.id 
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                : 'bg-white text-slate-950 hover:scale-[1.02]'
              }`}
            >
              {currentPlan === plan.id ? "ACTIVE" : plan.id === 'Free' ? "Initialize" : "Upgrade via SnapID"}
            </button>
          </div>
        ))}

        {/* Ultra / Admin Hidden Entry Point */}
        <div className="glass p-10 rounded-[3.5rem] border-indigo-500/30 bg-gradient-to-br from-indigo-600/10 to-transparent flex flex-col relative overflow-hidden group">
           <h3 className="text-2xl font-black mb-1 uppercase italic tracking-tighter text-indigo-400">EXECUTIVE</h3>
           <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-6 italic">Internal Protocol</p>
           <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center space-x-3 text-slate-400 text-sm font-medium">
                <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                <span>Full System Terminal</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm font-medium">
                <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                <span>Zero Latency Access</span>
              </li>
           </ul>
           <button 
             onClick={() => onSelectPlan('Ultra')}
             className="w-full py-5 rounded-[2rem] bg-indigo-600 text-white font-black uppercase tracking-widest text-[10px] hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 transition-all border border-indigo-400/30"
           >
             Security Clearance
           </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
