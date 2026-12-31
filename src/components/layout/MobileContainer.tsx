import React, { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';

interface MobileContainerProps {
  children: React.ReactNode;
}

export const MobileContainer: React.FC<MobileContainerProps> = ({ children }) => {
  const [isFrameView, setIsFrameView] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-start antialiased">
      {/* Desktop view switcher toggle */}
      <div className="hidden md:flex items-center justify-between w-full max-w-4xl py-2 px-6 bg-slate-950 text-xs text-slate-400 border-b border-slate-800">
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Modo de Exibição App Mobile</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFrameView(false)}
            className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
              !isFrameView ? 'bg-gold-400 text-slate-950 font-bold' : 'hover:text-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Tela Cheia</span>
          </button>
          <button
            onClick={() => setIsFrameView(true)}
            className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
              isFrameView ? 'bg-gold-400 text-slate-950 font-bold' : 'hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Moldura iPhone</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className={`w-full transition-all duration-300 ${
        isFrameView 
          ? 'my-8 max-w-[410px] h-[840px] rounded-[50px] border-[12px] border-slate-800 shadow-2xl overflow-hidden relative bg-white text-slate-900 flex flex-col' 
          : 'max-w-md min-h-screen bg-white text-slate-900 shadow-2xl relative pb-24'
      }`}>
        {/* Mock iPhone Notch when in frame view */}
        {isFrameView && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-5 bg-slate-800 rounded-b-xl z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-slate-900 rounded-full"></div>
          </div>
        )}

        <div className="w-full flex-1 overflow-y-auto pb-24">
          {children}
        </div>
      </div>
    </div>
  );
};
