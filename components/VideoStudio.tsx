
import React, { useState } from 'react';
import { PlanType } from '../types';
import { COST_PER_VIDEO } from '../constants';
import { startVideoGeneration, pollVideoStatus } from '../services/geminiService';

interface VideoStudioProps {
  currentPlan: PlanType;
  coins: number;
  onDeductCoins: (amount: number) => void;
  onBack?: () => void;
}

const VideoStudio: React.FC<VideoStudioProps> = ({ currentPlan, coins, onDeductCoins, onBack }) => {
  const isPaid = !['None', 'Free'].includes(currentPlan);
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (!isPaid) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back
          </button>
        )}
        <div className="glass p-12 rounded-[3rem] text-center border-dashed border-2 border-white/10">
          <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Cinema Module Locked</h2>
          <p className="text-slate-400 mb-8">Veo 3.1 video generation is a pro feature. Select a paid plan to activate high-end video creation.</p>
          <button className="bg-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-500 transition-all shadow-lg">
            Explore Plans
          </button>
        </div>
      </div>
    );
  }

  const handleGenerate = async () => {
    setError(null);
    if (coins < COST_PER_VIDEO) {
      setError(`Insufficient coins. Video generation costs ${COST_PER_VIDEO} coins.`);
      return;
    }

    setIsGenerating(true);
    setStatus('Initializing Veo engine...');
    try {
      let operation = await startVideoGeneration(prompt, aspectRatio, image || undefined);
      while (!operation.done) {
        setStatus('Rendering visual kinetics...');
        await new Promise(r => setTimeout(r, 8000));
        operation = await pollVideoStatus(operation);
      }
      const link = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (link) {
        const res = await fetch(`${link}&key=${process.env.API_KEY}`);
        const blob = await res.blob();
        setVideoUrl(URL.createObjectURL(blob));
        onDeductCoins(COST_PER_VIDEO);
      }
    } catch (e: any) {
      setError(e.message || "Video generation failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Studio
        </button>
      )}
      
      <div className="glass p-8 rounded-[2.5rem] border-white/5 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-black italic tracking-tighter">CINEMA VEO 3.1</h3>
          <div className="flex items-center space-x-2 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{COST_PER_VIDEO} Coins / Video</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
           <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Video Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-6 text-lg focus:ring-1 focus:ring-blue-500 outline-none min-h-[140px] text-white"
                placeholder="Cinematic drone shot of an alpine lake..."
              />
           </div>
           <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Reference Frame (Optional)</label>
              <div className="relative group h-[140px] bg-slate-900/50 border border-dashed border-white/10 rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer">
                {image ? (
                  <img src={image} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center">
                    <svg className="w-8 h-8 text-slate-600 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 00-2 2z" /></svg>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Image to Video</p>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
           </div>
        </div>

        <div className="flex items-center gap-4 mb-8">
           <select 
             value={aspectRatio} 
             onChange={(e: any) => setAspectRatio(e.target.value)}
             className="bg-white/5 border border-white/10 p-3 rounded-xl text-xs font-bold text-white outline-none"
           >
             <option value="16:9">Landscape 16:9</option>
             <option value="9:16">Portrait 9:16</option>
           </select>
        </div>

        {error && <p className="text-red-400 text-sm mt-4 font-semibold">⚠️ {error}</p>}
        
        <button 
          disabled={isGenerating || (!prompt.trim() && !image) || coins < COST_PER_VIDEO}
          onClick={handleGenerate}
          className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.01] active:scale-95 transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50"
        >
          {isGenerating ? status : "Initiate Cinematic Flow"}
        </button>
      </div>

      {videoUrl && (
        <div className="glass overflow-hidden rounded-[2.5rem] border-white/10 shadow-2xl animate-in zoom-in-95 duration-700">
          <video src={videoUrl} controls autoPlay loop className="w-full aspect-video" />
        </div>
      )}
    </div>
  );
};

export default VideoStudio;
