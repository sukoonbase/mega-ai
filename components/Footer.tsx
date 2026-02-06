
import React from 'react';

interface FooterProps {
  onAdminLogin?: (pin: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminLogin }) => {
  const handleAdminTrigger = () => {
    const pin = prompt("Enter Master Admin PIN:");
    if (pin && onAdminLogin) {
      onAdminLogin(pin);
    }
  };

  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-outfit font-bold tracking-tight text-white uppercase italic">MEGA AI</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Transforming the way humanity communicates through the power of advanced Gemini protocols, ChatGPT logic, and human-centric design.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Products</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Voice Studio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cinema Veo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Laboratory</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Google AI Studio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Company</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Mega AI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Research Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Ethics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-4">Get the latest Gemini updates.</p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 flex-grow text-white"
              />
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-bold transition-all text-white">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-600 text-xs">
          <p 
            className="cursor-pointer hover:text-slate-400 transition-colors select-none font-medium"
            onClick={handleAdminTrigger}
          >
            © 2024 Mega AI Inc. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors uppercase tracking-widest font-bold">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition-colors uppercase tracking-widest font-bold">Terms</a>
            <a href="#" className="hover:text-slate-400 transition-colors uppercase tracking-widest font-bold">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
