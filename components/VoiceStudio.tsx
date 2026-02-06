
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { VOICES, COST_PER_VOICE } from '../constants';
import { VoiceName, PlanType } from '../types';
import { generateVoice } from '../services/geminiService';
import { decode, decodeAudioData } from '../utils/audio';

interface VoiceStudioProps {
  currentPlan: PlanType;
  coins: number;
  onDeductCoins: (amount: number) => void;
}

const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Hindi', 'Arabic', 'Japanese', 'Russian', 'Italian', 'Chinese'];

const VoiceStudio: React.FC<VoiceStudioProps> = ({ currentPlan, coins, onDeductCoins }) => {
  const [text, setText] = useState('Welcome to Mega AI Studio. Add coins to start generating professional voices.');
  const [selectedVoice, setSelectedVoice] = useState<VoiceName>(VOICES[0].id);
  const [selectedLang, setSelectedLang] = useState('English');
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Favorites & Previews State
  const [favorites, setFavorites] = useState<VoiceName[]>([]);
  const [previewingId, setPreviewingId] = useState<VoiceName | null>(null);
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});

  const isPaid = !['None', 'Free'].includes(currentPlan);
  const audioContextRef = useRef<AudioContext | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('mega_ai_fav_voices');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  // Save favorites to local storage
  useEffect(() => {
    localStorage.setItem('mega_ai_fav_voices', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: VoiceName, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]
    );
  };

  const handlePreview = async (id: VoiceName, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // If clicking same preview, stop it
    if (previewingId === id) {
      previewAudioRef.current?.pause();
      setPreviewingId(null);
      return;
    }

    const voiceData = VOICES.find(v => v.id === id);
    if (!voiceData) return;

    if (!isPaid && !voiceData.isFree) {
      setError("Premium voices require an upgrade to preview.");
      return;
    }

    // Check if we already have the URL
    if (previewUrls[id]) {
      playPreview(id, previewUrls[id]);
      return;
    }

    setPreviewingId(id);
    try {
      const base64Audio = await generateVoice(voiceData.sampleText, id);
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      const wavBlob = bufferToWav(audioBuffer);
      const url = URL.createObjectURL(wavBlob);
      
      setPreviewUrls(prev => ({ ...prev, [id]: url }));
      playPreview(id, url);
    } catch (err: any) {
      setError("Preview failed. Check connection.");
      setPreviewingId(null);
    }
  };

  const playPreview = (id: VoiceName, url: string) => {
    if (previewAudioRef.current) {
      previewAudioRef.current.src = url;
      previewAudioRef.current.play();
      setPreviewingId(id);
      
      previewAudioRef.current.onended = () => {
        setPreviewingId(null);
      };
    }
  };

  // Filter and sort voices (favorites first)
  const availableVoices = useMemo(() => {
    const filtered = VOICES.filter(voice => voice.languages.includes(selectedLang));
    return [...filtered].sort((a, b) => {
      const aFav = favorites.includes(a.id);
      const bFav = favorites.includes(b.id);
      if (aFav && !bFav) return -1;
      if (!aFav && bFav) return 1;
      return 0;
    });
  }, [selectedLang, favorites]);

  useEffect(() => {
    const currentVoiceData = VOICES.find(v => v.id === selectedVoice);
    if (currentVoiceData && !currentVoiceData.languages.includes(selectedLang)) {
      if (availableVoices.length > 0) {
        setSelectedVoice(availableVoices[0].id);
      }
    }
  }, [selectedLang, availableVoices, selectedVoice]);

  const handleLangChange = (newLang: string) => {
    if (!isPaid && newLang !== 'English') {
      setError("Multi-language support is a Pro feature. Please upgrade your plan.");
      return;
    }
    setError(null);
    setSelectedLang(newLang);
  };

  const handleGenerate = async () => {
    setError(null);
    
    if (currentPlan === 'None') {
      setError("Please select a plan or buy coins to start.");
      return;
    }

    if (coins < COST_PER_VOICE) {
      setError("Insufficient coins. Please visit the Store to add coins.");
      return;
    }

    if (!isPaid && selectedLang !== 'English') {
      setError("Only English is allowed on the Free plan. Upgrade to unlock all languages.");
      return;
    }
    
    const voiceData = VOICES.find(v => v.id === selectedVoice);
    if (!isPaid && !voiceData?.isFree) {
      setError("Premium voices are locked for free users. Upgrade your plan.");
      return;
    }

    setIsGenerating(true);
    setAudioUrl(null);

    try {
      const base64Audio = await generateVoice(text, selectedVoice);
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      
      const wavBlob = bufferToWav(audioBuffer);
      setAudioUrl(URL.createObjectURL(wavBlob));
      onDeductCoins(COST_PER_VOICE);
    } catch (err: any) {
      setError(err.message || "Connection lost. Please check your network.");
    } finally {
      setIsGenerating(false);
    }
  };

  const bufferToWav = (buffer: AudioBuffer): Blob => {
    const numOfChan = buffer.numberOfChannels;
    const length = buffer.length * numOfChan * 2 + 44;
    const bufferArray = new ArrayBuffer(length);
    const view = new DataView(bufferArray);
    const channels = [];
    let i, sample, offset = 0, pos = 0;
    const setUint16 = (data: number) => { view.setUint16(pos, data, true); pos += 2; };
    const setUint32 = (data: number) => { view.setUint32(pos, data, true); pos += 4; };
    setUint32(0x46464952); setUint32(length - 8); setUint32(0x45564157); setUint32(0x20746d66);
    setUint32(16); setUint16(1); setUint16(numOfChan); setUint32(buffer.sampleRate);
    setUint32(buffer.sampleRate * 2 * numOfChan); setUint16(numOfChan * 2); setUint16(16);
    setUint32(0x61746164); setUint32(length - pos - 4);
    for(i = 0; i < buffer.numberOfChannels; i++) channels.push(buffer.getChannelData(i));
    while(pos < length) {
      for(i = 0; i < numOfChan; i++) {
        sample = Math.max(-1, Math.min(1, channels[i][offset]));
        sample = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF) | 0;
        view.setInt16(pos, sample, true); pos += 2;
      }
      offset++;
    }
    return new Blob([bufferArray], {type: "audio/wav"});
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      {/* Hidden Audio for Previews */}
      <audio ref={previewAudioRef} hidden />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-6 rounded-[2rem] border-white/5">
            <div className="mb-6">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">Language Context</label>
              <div className="relative">
                <select 
                  value={selectedLang} 
                  onChange={(e) => handleLangChange(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 p-4 rounded-2xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white appearance-none cursor-pointer font-bold shadow-inner"
                >
                  {LANGUAGES.map(l => (
                    <option key={l} value={l} className="bg-slate-900">
                      {l} {!isPaid && l !== 'English' ? ' (Locked)' : ''}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Voice Directory</h3>
              <div className="text-[10px] bg-amber-500/10 px-3 py-1 rounded-lg text-amber-500 font-black uppercase tracking-widest border border-amber-500/20">
                {COST_PER_VOICE} c / use
              </div>
            </div>
            
            <div className="space-y-3 max-h-[480px] overflow-y-auto custom-scrollbar pr-2 pb-4">
              {availableVoices.length > 0 ? (
                availableVoices.map((voice) => {
                  const locked = !isPaid && !voice.isFree;
                  const isFav = favorites.includes(voice.id);
                  const isPreviewing = previewingId === voice.id;
                  
                  return (
                    <div
                      key={voice.id}
                      onClick={() => !locked && setSelectedVoice(voice.id)}
                      className={`group w-full flex items-center p-4 rounded-3xl border transition-all relative overflow-hidden cursor-pointer ${
                        selectedVoice === voice.id ? 'bg-blue-600/10 border-blue-500/50 shadow-lg shadow-blue-500/5' : 'bg-white/5 border-white/5'
                      } ${locked ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-white/10 hover:border-white/10'}`}
                    >
                      {/* Active Indicator Bar */}
                      {selectedVoice === voice.id && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                      )}

                      <div className="flex-grow flex items-center gap-4">
                        <button 
                          onClick={(e) => handlePreview(voice.id, e)}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                            isPreviewing ? 'bg-blue-500 text-white' : 'bg-white/10 text-slate-400 group-hover:bg-blue-600/20 group-hover:text-blue-400'
                          }`}
                        >
                          {isPreviewing ? (
                             <div className="flex gap-0.5 items-end h-3">
                               <div className="w-0.5 bg-white animate-[bounce_0.6s_infinite] h-2"></div>
                               <div className="w-0.5 bg-white animate-[bounce_0.8s_infinite] h-3"></div>
                               <div className="w-0.5 bg-white animate-[bounce_0.5s_infinite] h-1.5"></div>
                             </div>
                          ) : (
                            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                          )}
                        </button>

                        <div className="text-left flex-grow">
                          <p className={`font-black text-sm uppercase italic tracking-tighter ${selectedVoice === voice.id ? 'text-blue-400' : 'text-slate-200'}`}>{voice.name}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{voice.style}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={(e) => toggleFavorite(voice.id, e)}
                          className={`p-2 rounded-xl transition-all ${isFav ? 'text-red-500' : 'text-slate-600 opacity-0 group-hover:opacity-100 hover:text-red-400'}`}
                        >
                           <svg className="w-4 h-4" fill={isFav ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </button>
                        {locked && (
                          <svg className="w-3 h-3 text-slate-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-slate-700 text-[10px] font-black uppercase tracking-widest py-10 italic">Filter mismatch.</p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="glass p-10 rounded-[3rem] min-h-[500px] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.3)] border-white/5 relative group">
            {/* Top Bar for Canvas */}
            <div className="flex items-center justify-between mb-8 opacity-40 group-focus-within:opacity-100 transition-opacity">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Synthesizer Active</span>
               </div>
               <div className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                  {text.length} / 5000 chars
               </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-grow w-full bg-transparent border-none resize-none focus:ring-0 text-2xl text-slate-200 placeholder-slate-800 font-outfit font-light leading-relaxed custom-scrollbar"
              placeholder="Inject your narrative protocol here..."
            />
            
            <div className="mt-8 pt-10 border-t border-white/5 flex flex-col gap-6">
              {audioUrl && (
                <div className="p-6 bg-blue-600/5 rounded-[2rem] border border-blue-500/10 flex items-center gap-6 animate-in slide-in-from-bottom-6 duration-500">
                   <div className="flex-grow">
                     <p className="text-[10px] font-black text-blue-400 mb-3 uppercase tracking-[0.4em] italic">Generation Complete</p>
                     <audio src={audioUrl} controls className="w-full h-10 accent-blue-500" />
                   </div>
                   <a href={audioUrl} download="mega-ai-export.wav" className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-500/20 active:scale-90">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   </a>
                </div>
              )}
              
              {error && (
                <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-center gap-4 animate-in fade-in zoom-in-95">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 font-bold">!</div>
                  <p className="text-red-400 text-[10px] font-black uppercase tracking-widest">{error}</p>
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !text.trim() || coins < COST_PER_VOICE}
                className={`w-full py-6 rounded-3xl font-black text-xs uppercase tracking-[0.4em] italic transition-all shadow-2xl ${
                  coins < COST_PER_VOICE 
                  ? 'bg-slate-900 text-slate-700 border border-white/5 cursor-not-allowed' 
                  : 'bg-white text-slate-950 hover:bg-blue-50 hover:scale-[1.02] active:scale-95 disabled:opacity-50'
                }`}
              >
                {coins < COST_PER_VOICE ? "Vault Balance Depleted" : isGenerating ? "Processing Neural Weights..." : "Commence Voice Synthesis"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceStudio;
