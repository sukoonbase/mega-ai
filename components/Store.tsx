
import React, { useState } from 'react';
import { COIN_BUNDLES } from '../constants';
import { CoinBundle } from '../types';

interface StoreProps {
  onPurchase: (amount: number) => void;
  onBack?: () => void;
}

const Store: React.FC<StoreProps> = ({ onPurchase, onBack }) => {
  const [msg, setMsg] = useState('');

  const handlePurchase = (bundle: CoinBundle) => {
    // Redirecting to Help Center as requested
    window.open('https://help.mega-ai.com/billing-support', '_blank');
    setMsg('Redirecting to Help Center for secure purchase...');
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="mb-8">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Home
          </button>
        )}
      </div>

      <div className="text-center mb-16">
        <h2 className="text-5xl font-outfit font-bold mb-4">Coin Vault</h2>
        <p className="text-slate-400 max-w-xl mx-auto">Purchase coins to fuel your AI generations. Voice costs 10 coins, Video costs 10 coins, AI Lab costs 5 coins.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {COIN_BUNDLES.map((bundle) => (
          <div 
            key={bundle.id}
            className={`glass p-8 rounded-[2.5rem] border transition-all flex flex-col items-center text-center ${
              bundle.popular ? 'border-amber-500 ring-4 ring-amber-500/10 scale-105 z-10' : 'border-white/5 hover:border-white/10'
            }`}
          >
            {bundle.popular && (
              <span className="bg-amber-500 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900 mb-6">Most Popular</span>
            )}
            
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 shadow-inner border border-amber-500/20 text-amber-500">
               <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.94 6.94a.75.75 0 111.06 1.06L9.06 9H11a3 3 0 110 6H9a.75.75 0 010-1.5h2a1.5 1.5 0 100-3H9.06l.94.94a.75.75 0 11-1.06 1.06L7.44 11a.75.75 0 010-1.06l1.5-1.5z" clipRule="evenodd" />
               </svg>
            </div>

            <h3 className="text-2xl font-bold mb-2">{bundle.name}</h3>
            <p className="text-4xl font-black mb-4 text-white">{bundle.coins} <span className="text-sm font-bold text-amber-500 uppercase">Coins</span></p>
            
            <div className="mb-8 p-3 bg-white/5 rounded-2xl w-full">
               <p className="text-xs text-slate-500">Fixed Price</p>
               <p className="text-xl font-bold text-slate-200">${bundle.price}.00</p>
            </div>

            <button 
              onClick={() => handlePurchase(bundle)}
              className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg ${
                bundle.popular ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>

      {msg && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 px-8 py-4 rounded-2xl font-bold shadow-2xl animate-in fade-in slide-in-from-bottom-5 z-50">
           {msg}
        </div>
      )}
    </div>
  );
};

export default Store;
