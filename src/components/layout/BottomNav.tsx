import React from 'react';
import { Home, Grid, Headphones, Dumbbell, Bot, Star, User } from 'lucide-react';

export type TabType = 'home' | 'categories' | 'dialogues' | 'exercises' | 'ai' | 'favorites' | 'profile';

interface BottomNavProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  favoritesCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  favoritesCount,
}) => {
  const tabs = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'categories', label: 'Categorias', icon: Grid },
    { id: 'dialogues', label: 'Diálogos', icon: Headphones },
    { id: 'exercises', label: 'Treino', icon: Dumbbell },
    { id: 'ai', label: 'IA Tutor', icon: Bot },
    { id: 'favorites', label: 'Favoritos', icon: Star, badge: favoritesCount },
    { id: 'profile', label: 'Perfil', icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-100 py-1 px-2 shadow-lg">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id as TabType)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-slate-950 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gold-400/20 rounded-xl -z-10 animate-fade-in" />
              )}
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'stroke-[2.5px] text-slate-950' : 'stroke-[1.75px]'
                  }`}
                />
                {'badge' in tab && tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1 -right-2 bg-gold-400 text-slate-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span className={`text-[10px] mt-1 tracking-tight ${isActive ? 'font-black text-slate-900' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
