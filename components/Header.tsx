import React from 'react';
import { Activity, Scan, Sparkles, Zap } from 'lucide-react';

interface HeaderProps {
  onLogoClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0B0F19]/70 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <div 
          onClick={onLogoClick}
          className="flex items-center gap-3 group cursor-pointer select-none"
        >
          <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-teal-500/10 to-blue-600/10 border border-teal-500/20 group-hover:border-teal-400/40 transition-all duration-500 shadow-[0_0_20px_rgba(20,184,166,0.1)] group-hover:shadow-[0_0_25px_rgba(20,184,166,0.25)] group-hover:scale-105">
            <Scan className="w-5 h-5 md:w-6 md:h-6 text-teal-400 absolute transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.5} />
            <Activity className="w-3 h-3 md:w-4 md:h-4 text-cyan-300 relative z-10" strokeWidth={2.5} />
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-teal-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white leading-none flex items-center">
              MedLens
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">.AI</span>
            </h1>
            <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase group-hover:text-teal-400/80 transition-colors duration-300 pl-0.5">Medical Vision</span>
          </div>
        </div>

        {/* Right Side Decoration */}
        <div className="hidden sm:flex items-center gap-4">
           {/* Status Badge */}
           <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-400 flex items-center gap-2 hover:bg-white/10 transition-colors cursor-default backdrop-blur-sm">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
             </span>
             Gemini 3.0 Pro Active
           </div>
           
           {/* Beta Tag */}
           <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500/20 to-blue-500/20 border border-white/10 text-purple-300 hover:text-white hover:border-purple-400/50 transition-all cursor-help" title="Multi-Model Architecture">
              <Sparkles size={14} />
           </div>
        </div>

      </div>
      
      {/* Decorative Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"></div>
    </header>
  );
};

export default Header;