
import React, { useState } from 'react';
import { PlanType } from '../types';
import { runAILabQuery } from '../services/geminiService';

interface AdminDashboardProps {
  currentPlan: PlanType;
  onBack?: () => void;
}

interface UserSummary {
  id: string;
  email: string;
  plan: string;
  coins: number;
  status: 'Active' | 'Suspended';
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentPlan, onBack }) => {
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(currentPlan === 'Ultra');
  const [activeView, setActiveView] = useState<'mcb' | 'studio' | 'users'>('mcb');
  
  // AI Studio State
  const [systemInstruction, setSystemInstruction] = useState('You are the Mega AI core controller.');
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('gemini-3-pro-preview');
  const [temp, setTemp] = useState(0.7);
  const [isGenerating, setIsGenerating] = useState(false);
  const [studioResult, setStudioResult] = useState('');

  const [users] = useState<UserSummary[]>([
    { id: 'usr_001', email: 'alex@example.com', plan: 'Free', coins: 10, status: 'Active' },
    { id: 'usr_002', email: 'sara.smith@mega.ai', plan: 'Pro', coins: 450, status: 'Active' },
    { id: 'usr_003', email: 'admin@mega.ai', plan: 'Ultra', coins: 999999, status: 'Active' },
  ]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '3312558875') {
      setIsAuthorized(true);
    } else {
      alert("VERIFICATION FAILED. SESSION LOGGED.");
      setPin('');
    }
  };

  const handleStudioRun = async () => {
    setIsGenerating(true);
    try {
      // Reusing Lab Query logic but with Studio parameters
      const res = await runAILabQuery({ 
        prompt, 
        useSearch: model.includes('flash'),
        useThinking: model.includes('pro') 
      });
      setStudioResult(res.text);
    } catch (err: any) {
      setStudioResult(`Error: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isAuthorized) {
    return (
      <div className="max-w-md mx-auto py-20 animate-in zoom-in-95 duration-500">
        <div className="glass p-10 rounded-[3rem] border-red-500/20 shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse"></div>
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white italic mb-2">RESTRICTED TERMINAL</h2>
          <p className="text-slate-500 text-[10px] mb-8 uppercase tracking-widest font-black">Authorized Personnel Only</p>
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="ENTER PIN"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-2xl text-center font-mono tracking-[1em] text-blue-400 outline-none focus:border-blue-500 transition-all"
            />
            <button className="w-full bg-blue-600 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
              Unlock Console
            </button>
          </form>
          {onBack && (
            <button onClick={onBack} className="mt-6 text-slate-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest">
              Exit
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 animate-in fade-in duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <span className="text-white font-black text-2xl italic">M</span>
          </div>
          <div>
            <h2 className="text-3xl font-outfit font-black tracking-tighter text-white uppercase italic leading-none">MASTER CONTROL</h2>
            <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Admin Operations Hub</p>
          </div>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button onClick={() => setActiveView('mcb')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'mcb' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}>Dashboard</button>
          <button onClick={() => setActiveView('studio')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'studio' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}>AI Studio</button>
          <button onClick={() => setActiveView('users')} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'users' ? 'bg-purple-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}>User Base</button>
        </div>
      </div>

      {activeView === 'studio' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4">
          {/* Studio Parameters */}
          <div className="lg:col-span-3 space-y-6">
            <div className="glass p-6 rounded-[2rem] border-white/5">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Parameters</h3>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black mb-2 block">Model Selection</label>
                  <select 
                    value={model} 
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
                  >
                    <option value="gemini-3-pro-preview">Gemini 3 Pro</option>
                    <option value="gemini-3-flash-preview">Gemini 3 Flash</option>
                    <option value="gemini-2.5-flash-lite">Gemini 2.5 Lite</option>
                  </select>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] text-slate-400 uppercase font-black">Temperature</label>
                    <span className="text-[10px] text-indigo-400 font-bold">{temp}</span>
                  </div>
                  <input type="range" min="0" max="2" step="0.1" value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))} className="w-full h-1 bg-slate-800 appearance-none cursor-pointer accent-indigo-500" />
                </div>
                <div className="pt-4 border-t border-white/5 space-y-3">
                   <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-300 font-bold uppercase">Google Search</span>
                      <div className="w-8 h-4 bg-indigo-600 rounded-full relative"><div className="absolute top-0.5 left-4.5 w-3 h-3 bg-white rounded-full"></div></div>
                   </div>
                   <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-300 font-bold uppercase">JSON Mode</span>
                      <div className="w-8 h-4 bg-slate-800 rounded-full relative"><div className="absolute top-0.5 left-0.5 w-3 h-3 bg-white/20 rounded-full"></div></div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Studio Editor */}
          <div className="lg:col-span-9 space-y-6">
             <div className="glass rounded-[2rem] border-white/5 overflow-hidden flex flex-col min-h-[600px]">
                <div className="p-4 border-b border-white/5 bg-white/5">
                   <p className="text-[10px] text-slate-500 uppercase font-black">System Instruction</p>
                   <textarea 
                     value={systemInstruction}
                     onChange={(e) => setSystemInstruction(e.target.value)}
                     className="w-full bg-transparent border-none text-xs text-slate-300 italic p-0 mt-2 focus:ring-0 resize-none"
                     rows={2}
                   />
                </div>
                <div className="flex-grow flex flex-col p-6 space-y-4">
                   <div className="flex-grow bg-black/20 rounded-2xl p-4 overflow-y-auto custom-scrollbar">
                      {studioResult ? (
                        <div className="prose prose-invert max-w-none text-sm leading-relaxed">
                           {studioResult}
                        </div>
                      ) : (
                        <p className="text-slate-700 italic text-center mt-20">Output will appear here...</p>
                      )}
                   </div>
                   <div className="relative">
                      <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-indigo-500 outline-none min-h-[100px]"
                      />
                      <button 
                        onClick={handleStudioRun}
                        disabled={isGenerating || !prompt}
                        className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50"
                      >
                        {isGenerating ? 'Running...' : 'Run'}
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      ) : activeView === 'users' ? (
        <div className="glass rounded-[2.5rem] overflow-hidden border-white/5 shadow-2xl animate-in fade-in">
          <div className="p-8 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-300 italic">User Registry</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-black/20 text-[10px] uppercase tracking-widest font-black text-slate-500">
                <tr>
                  <th className="px-8 py-6">User</th>
                  <th className="px-8 py-6">Tier</th>
                  <th className="px-8 py-6">Vault</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6 text-white font-bold">{user.email}</td>
                    <td className="px-8 py-6">
                      <span className="bg-blue-500/10 text-blue-400 px-2 py-1 rounded-lg text-[10px] font-black uppercase">{user.plan}</span>
                    </td>
                    <td className="px-8 py-6 text-amber-500 font-bold">{user.coins}</td>
                    <td className="px-8 py-6 text-green-500 text-[10px] font-black uppercase">{user.status}</td>
                    <td className="px-8 py-6 text-right">
                       <button className="text-slate-600 hover:text-red-500">Suspend</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* MCB DASHBOARD */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-left-4">
           <div className="lg:col-span-2 space-y-8">
              <div className="glass p-10 rounded-[3rem] border-white/5 relative overflow-hidden bg-gradient-to-br from-blue-600/10 to-transparent">
                 <h2 className="text-5xl font-black italic tracking-tighter text-white mb-4">GLOBAL OPS</h2>
                 <p className="text-slate-500 text-sm font-medium">Monitoring Mega AI nodes across 12 distributed clusters.</p>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                    <div><p className="text-[10px] text-slate-600 font-black uppercase">Sync</p><p className="text-xl font-black text-green-500">Online</p></div>
                    <div><p className="text-[10px] text-slate-600 font-black uppercase">Traffic</p><p className="text-xl font-black text-blue-400">Low</p></div>
                    <div><p className="text-[10px] text-slate-600 font-black uppercase">Errors</p><p className="text-xl font-black text-slate-200">0.001%</p></div>
                    <div><p className="text-[10px] text-slate-600 font-black uppercase">Uptime</p><p className="text-xl font-black text-indigo-400">99.9%</p></div>
                 </div>
              </div>
              <div className="glass p-8 rounded-[2rem] border-white/5 font-mono text-[10px] text-slate-600 leading-loose">
                 <p className="text-green-500/50">> root@mega-ai: system boot successful.</p>
                 <p className="text-blue-500/50">> Loading Gemini 3 Flash weights... Done.</p>
                 <p className="text-indigo-500/50">> Initializing Video Veo Cluster... Ready.</p>
                 <p className="text-slate-700">> Checking user balances... All synchronized.</p>
                 <p className="text-slate-700">> Listening for secure auth triggers...</p>
              </div>
           </div>
           <div className="space-y-6">
              <div className="glass p-8 rounded-[2rem] border-white/5">
                 <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 italic">System Toggles</h3>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-300 italic">Fast Inference</span><div className="w-8 h-4 bg-green-500 rounded-full relative"><div className="absolute top-0.5 left-4.5 w-3 h-3 bg-white rounded-full"></div></div></div>
                    <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-300 italic">Video Gen</span><div className="w-8 h-4 bg-green-500 rounded-full relative"><div className="absolute top-0.5 left-4.5 w-3 h-3 bg-white rounded-full"></div></div></div>
                    <div className="flex items-center justify-between"><span className="text-xs font-bold text-red-400 italic">Admin Shield</span><div className="w-8 h-4 bg-red-600 rounded-full relative"><div className="absolute top-0.5 left-4.5 w-3 h-3 bg-white rounded-full"></div></div></div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
