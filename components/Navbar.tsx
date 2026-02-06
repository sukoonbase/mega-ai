
import React from 'react';
import { PlanType, TabType } from '../types';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  currentPlan: PlanType;
  coins: number;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, currentPlan, coins }) => {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onTabChange('create')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-outfit font-bold tracking-tight leading-none text-white">MEGA AI</span>
            {currentPlan !== 'None' && (
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1">
                {currentPlan} Member
              </span>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-8">
          <button onClick={() => onTabChange('create')} className={`transition-all text-sm font-medium ${activeTab === 'create' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}>Home</button>
          <button onClick={() => onTabChange('video')} className={`transition-all text-sm font-medium ${activeTab === 'video' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}>Cinema</button>
          <button onClick={() => onTabChange('lab')} className={`transition-all text-sm font-medium ${activeTab === 'lab' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}>AI Lab</button>
          <button onClick={() => onTabChange('pricing')} className={`transition-all text-sm font-medium ${activeTab === 'pricing' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}>Plans</button>
          <button onClick={() => onTabChange('help')} className={`transition-all text-sm font-medium ${activeTab === 'help' ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}>Help Center</button>
          <button onClick={() => onTabChange('store')} className={`transition-all text-sm font-medium ${activeTab === 'store' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-white'}`}>Store</button>
          {currentPlan === 'Ultra' && (
            <button onClick={() => onTabChange('admin')} className={`transition-all text-sm font-medium ${activeTab === 'admin' ? 'text-red-400 font-bold underline decoration-2 underline-offset-4' : 'text-red-500/80 hover:text-red-400'}`}>Admin</button>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full shadow-inner">
             <svg className="w-4 h-4 text-amber-500 shadow-amber-500/50" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.94 6.94a.75.75 0 111.06 1.06L9.06 9H11a3 3 0 110 6H9a.75.75 0 010-1.5h2a1.5 1.5 0 100-3H9.06l.94.94a.75.75 0 11-1.06 1.06L7.44 11a.75.75 0 010-1.06l1.5-1.5z" clipRule="evenodd" />
             </svg>
             <span className="text-sm font-bold text-amber-500">{coins}</span>
          </div>

          {currentPlan === 'None' ? (
            <button onClick={() => onTabChange('pricing')} className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold hover:bg-blue-50 transition-all text-sm shadow-lg">
              Upgrade
            </button>
          ) : (
            <button onClick={() => onTabChange('billing')} className="flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-full hover:bg-blue-500/20 transition-all">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-bold text-blue-400">{currentPlan === 'Ultra' ? 'ADMIN' : 'Billing'}</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
