
import React, { useState } from 'react';
import { PlanType } from '../types';

interface BillingProps {
  onPaymentSuccess: (plan: PlanType) => void;
  onBack?: () => void;
}

const Billing: React.FC<BillingProps> = ({ onPaymentSuccess, onBack }) => {
  const [promoCode, setPromoCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [msg, setMsg] = useState<{ text: string, type: 'info' | 'success' | 'error' }>({ text: '', type: 'info' });

  const handlePromoSubmit = () => {
    setMsg({ text: '', type: 'info' });
    
    // Admin Code Activation (36549800 is now hidden from UI)
    if (promoCode === '36549800') {
      setIsProcessing(true);
      setTimeout(() => {
        setMsg({ text: 'RESTRICTED ACCESS GRANTED: INITIALIZING ROOT SESSION', type: 'success' });
        onPaymentSuccess('Ultra');
        setIsProcessing(false);
      }, 1500);
      return;
    }

    setMsg({ text: 'ACCESS DENIED: INVALID SECURITY KEY. IP LOGGED.', type: 'error' });
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6 animate-in slide-in-from-bottom-8 duration-700">
      <div className="mb-8">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Abort Connection
          </button>
        )}
      </div>

      <div className="flex flex-col space-y-8">
        <div className="text-center mb-4">
          <div className="inline-block px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
             Level 5 Restricted Area
          </div>
          <h2 className="text-4xl font-outfit font-black italic tracking-tighter text-white uppercase">GATEWAY TERMINAL</h2>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest font-bold">Encrypted Multi-Factor Authentication Required</p>
        </div>

        <div className="glass p-12 rounded-[3.5rem] bg-black/60 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          
          <h3 className="text-2xl font-black mb-2 text-white italic tracking-tighter uppercase">VERIFY CLEARANCE</h3>
          <p className="text-xs text-slate-500 mb-10 font-bold uppercase tracking-widest leading-relaxed">
            Provide your administrative master key to authorize system-wide Ultra Status activation.
          </p>
          
          <div className="space-y-6">
            <div className="relative">
              <input 
                type="password" 
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-black/80 border border-white/10 p-6 rounded-[2rem] outline-none focus:border-blue-500/50 text-center font-mono tracking-[1em] text-3xl text-blue-500 placeholder-slate-800 transition-all shadow-2xl" 
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[8px] text-slate-700 font-black uppercase tracking-[0.3em]">SHA-512 Handshake</div>
            </div>

            <button 
              onClick={handlePromoSubmit}
              disabled={!promoCode || isProcessing}
              className={`w-full py-5 rounded-[2rem] font-black hover:scale-[1.01] active:scale-95 transition-all uppercase tracking-[0.3em] text-xs ${
                !promoCode || isProcessing 
                ? 'bg-slate-900 text-slate-700 border border-white/5 cursor-not-allowed' 
                : 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 border border-blue-400/30'
              }`}
            >
              {isProcessing ? "DECRYPTING..." : "AUTHORIZE ACCESS"}
            </button>
          </div>

          {msg.text && (
            <div className={`mt-8 p-5 rounded-2xl border animate-in zoom-in-95 ${
              msg.type === 'success' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
              msg.type === 'error' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-slate-800/50 text-slate-400 border-white/5'
            }`}>
              <p className="text-[10px] font-black text-center uppercase tracking-[0.2em] leading-relaxed italic">
                {msg.text}
              </p>
            </div>
          )}
        </div>

        <div className="text-center p-8">
           <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.4em] mb-2">Lost Credentials?</p>
           <button 
             onClick={() => window.open('https://snapchat.com/add/mega_ai_ops', '_blank')}
             className="text-blue-500 hover:text-blue-400 font-black text-xs uppercase tracking-widest transition-all"
           >
             Contact SnapID Support
           </button>
        </div>
      </div>
    </div>
  );
};

export default Billing;
