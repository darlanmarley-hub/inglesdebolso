import React from 'react';
import {
  Bell,
  BellRing,
  Volume2,
  VolumeX,
  Layers,
  Youtube,
  BookOpen,
  List,
  BarChart3,
} from 'lucide-react';
import { AnkiSettings } from '../../types';

export type AnkiTab = 'decks' | 'youtube' | 'study' | 'browser' | 'stats';

interface AnkiHeaderProps {
  activeTab: AnkiTab;
  onSelectTab: (tab: AnkiTab) => void;
  settings: AnkiSettings;
  onToggleAutoPlay: () => void;
  onOpenReminderSettings: () => void;
  dueTodayCount: number;
  hideBottomNav?: boolean;
}

const TABS: { id: AnkiTab; label: string; mobileLabel: string; icon: React.ReactNode }[] = [
  { id: 'decks', label: 'Baralhos', mobileLabel: 'Baralhos', icon: <Layers className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> },
  { id: 'youtube', label: 'YouTube', mobileLabel: 'YouTube', icon: <Youtube className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> },
  { id: 'study', label: 'Aprofundar', mobileLabel: 'Estudar', icon: <BookOpen className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> },
  { id: 'browser', label: 'Painel', mobileLabel: 'Frases', icon: <List className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> },
  { id: 'stats', label: 'Estatísticas', mobileLabel: 'Stats', icon: <BarChart3 className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> },
];

export const AnkiHeader: React.FC<AnkiHeaderProps> = ({
  activeTab,
  onSelectTab,
  settings,
  onToggleAutoPlay,
  onOpenReminderSettings,
  dueTodayCount,
  hideBottomNav = false,
}) => {
  return (
    <>
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => onSelectTab('decks')}
            className="flex items-center gap-2.5 group text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-xs shadow-sm group-active:scale-95 transition-transform">
              IB
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight block leading-none">
                Inglês de Bolso
              </span>
              <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                Anki • Áudio • YouTube
              </span>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden sm:flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl border border-slate-200/70">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onToggleAutoPlay}
              title={
                settings.autoPlayAudio
                  ? 'Áudio automático ligado'
                  : 'Áudio automático desligado'
              }
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 ${
                settings.autoPlayAudio
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              {settings.autoPlayAudio ? (
                <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              )}
              <span className="hidden md:inline">
                {settings.autoPlayAudio ? 'Áudio' : 'Mudo'}
              </span>
            </button>

            <button
              onClick={onOpenReminderSettings}
              title="Lembrete diário"
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors relative active:scale-95 ${
                settings.reminderEnabled
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {settings.reminderEnabled ? (
                <BellRing className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              ) : (
                <Bell className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              )}
              {dueTodayCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Native Mobile Bottom Navigation Bar */}
      {!hideBottomNav && (
        <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-5 gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all active:scale-95 ${
                    isActive
                      ? 'text-blue-600 bg-blue-50/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <div className={isActive ? 'scale-110 transition-transform' : ''}>
                    {tab.icon}
                  </div>
                  <span
                    className={`text-[10px] mt-1 leading-none ${
                      isActive ? 'font-extrabold' : 'font-semibold'
                    }`}
                  >
                    {tab.mobileLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
