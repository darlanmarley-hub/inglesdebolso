import React from 'react';
import { Search, Star, ShieldCheck, Sparkles, WifiOff, Settings } from 'lucide-react';
import { UserProfile } from '../../types';

interface HeaderProps {
  profile: UserProfile;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenAdmin: () => void;
  onOpenProfile: () => void;
  onOpenPremium: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  onOpenSearch,
  onOpenFavorites,
  onOpenAdmin,
  onOpenProfile,
  onOpenPremium,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 py-3 shadow-sm transition-all">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        {/* Logo & Brand */}
        <button 
          onClick={onOpenProfile} 
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-gold-glow group-hover:scale-105 transition-transform">
            <span>📖</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-base tracking-tight text-slate-900 leading-tight">
                Inglês de Bolso
              </h1>
              {profile.isPremium ? (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-gold-400 text-slate-950 flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5 fill-current" /> PRO
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600">
                  FREE
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-slate-500">Viagens sem perrengue</p>
          </div>
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 active:scale-95 transition-all"
            title="Buscar frases"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenFavorites}
            className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 active:scale-95 transition-all"
            title="Favoritos"
          >
            <Star className="w-5 h-5 text-gold-500 fill-gold-400" />
            {profile.favorites.phrases.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                {profile.favorites.phrases.length}
              </span>
            )}
          </button>

          {!profile.isPremium && (
            <button
              onClick={onOpenPremium}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-gold-400 text-xs font-bold flex items-center gap-1 shadow-sm active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Assinar</span>
            </button>
          )}

          <button
            onClick={onOpenAdmin}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all"
            title="Painel Admin CMS"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
