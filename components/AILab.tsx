
import React, { useState } from 'react';
import { PlanType } from '../types';
import { COST_PER_LAB } from '../constants';
import { runAILabQuery } from '../services/geminiService';

interface AILabProps {
  currentPlan: PlanType;
  coins: number;
  onDeductCoins: (amount: number) => void;
  onBack?: () => void;
}

const AILab: React.FC<AILabProps> = ({ currentPlan, coins, onDeductCoins, onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [useSearch, setUseSearch] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ text: string; grounding: any[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isPaid = !['None', 'Free'].includes(currentPlan);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleRun = async () => {
    setError(null);
    if (coins < COST_PER_LAB) {
      setError(`Recharge required.`);
      return;
    }

    setIsProcessing(true);
    try {
      // Logic for choosing model happens in geminiService.ts
      const res = await runAILabQuery({ prompt, image: image || undefined, useSearch, useThinking });
      setResult(res);
      onDeductCoins(COST_PER_LAB);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isPaid && currentPlan !== 'Ultra') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass p-12 rounded-[3rem] text-center">
          <h2 className="text-2xl font-black mb-4 uppercase italic">Advanced Lab Restricted</h2>
          <p className="text-slate-500 mb-8 text-sm">Vision and Deep Search analysis require active membership.</p>
          <button onClick={() => window.open('https://snapchat.com/add/mega_ai_ops', '_blank')} className="bg-blue-600 px-8 py-3 rounded-full font-black uppercase text-xs">Upgrade</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="glass p-8 rounded-[2.5rem] border-white/5 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black italic tracking-tighter">AI LAB</h2>
          <div className="bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20">
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{COST_PER_LAB} Coins</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4">
             <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Input Prompt</label>
             <textarea
               value={prompt}
               onChange={(e) => setPrompt(e.target.value)}
               placeholder="Describe an image or ask a question..."
               className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-6 text-slate-200 min-h-[150px] focus:ring-1 focus:ring-blue-500 outline-none"
             />
          </div>

          <div className="space-y-4">
             <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Visual Input</label>
             <div className="relative group aspect-video bg-slate-900/50 border border-dashed border-white/10 rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer">
                {image ? (
                  <img src={image} className="w-full h-full object-cover" alt="Input" />
                ) : (
                  <div className="text-center">
                    <svg className="w-10 h-10 text-slate-700 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 00-2 2z" /></svg>
                    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">Upload</p>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
             </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
           <button 
             onClick={() => { setUseSearch(!useSearch); setUseThinking(false); }}
             className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all flex items-center gap-2 ${useSearch ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-slate-500'}`}
           >
             Search Grounding
           </button>
           <button 
             onClick={() => { setUseThinking(!useThinking); setUseSearch(false); }}
             className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all flex items-center gap-2 ${useThinking ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white/5 border-white/10 text-slate-500'}`}
           >
             Deep Analysis
           </button>
           <div className="flex-grow"></div>
           <div className="px-3 py-2 bg-white/5 rounded-xl flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fast Engine Active</span>
           </div>
        </div>

        {error && <p className="text-red-500 text-xs mb-4 font-black uppercase tracking-widest italic">{error}</p>}

        <button 
          onClick={handleRun}
          disabled={isProcessing || !prompt.trim()}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.01] transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50"
        >
          {isProcessing ? "GENERATING..." : "RUN AI REQUEST"}
        </button>
      </div>

      {result && (
        <div className="glass p-10 rounded-[2.5rem] border-white/10 animate-in slide-in-from-bottom-8">
           <h3 className="text-sm font-black mb-6 text-blue-400 uppercase italic tracking-widest">Response Stream</h3>
           <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm font-medium">
             {result.text}
           </div>
        </div>
      )}
    </div>
  );
};

export default AILab;
