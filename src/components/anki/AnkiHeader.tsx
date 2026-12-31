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
  { id: 'decks', label: 'Baralhos', mobileLabel: 'Baralhos', icon: <Layers className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" /> },
  { id: 'youtube', label: 'YouTube', mobileLabel: 'YouTube', icon: <Youtube className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" /> },
  { id: 'study', label: 'Aprofundar', mobileLabel: 'Estudar', icon: <BookOpen className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" /> },
  { id: 'browser', label: 'Painel', mobileLabel: 'Frases', icon: <List className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" /> },
  { id: 'stats', label: 'Estatísticas', mobileLabel: 'Stats', icon: <BarChart3 className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" /> },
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand (never wraps or squishes) */}
          <button
            onClick={() => onSelectTab('decks')}
            className="flex items-center gap-2.5 group text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm shadow-sm shrink-0 group-active:scale-95 transition-transform">
              IB
            </div>
            <div className="whitespace-nowrap">
              <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-none">
                Inglês de Bolso
              </span>
              <span className="text-[11px] text-slate-400 font-medium hidden lg:block mt-0.5">
                Anki • Áudio • YouTube
              </span>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200/80 shrink-0">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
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
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors active:scale-95 ${
                settings.autoPlayAudio
                  ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100/70'
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {settings.autoPlayAudio ? (
                <Volume2 className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {settings.autoPlayAudio ? 'Áudio' : 'Mudo'}
              </span>
            </button>

            <button
              onClick={onOpenReminderSettings}
              title="Lembrete diário"
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors relative active:scale-95 ${
                settings.reminderEnabled
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {settings.reminderEnabled ? (
                <BellRing className="w-4 h-4 shrink-0" />
              ) : (
                <Bell className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden sm:inline">Lembrete</span>
              {dueTodayCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Native Mobile & Tablet Bottom Navigation Bar */}
      {!hideBottomNav && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-2 pt-2 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-5 gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl transition-all active:scale-95 ${
                    isActive
                      ? 'text-blue-600 bg-blue-50/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <div className={isActive ? 'scale-110 transition-transform' : ''}>
                    {tab.icon}
                  </div>
                  <span
                    className={`text-[11px] mt-1 leading-none whitespace-nowrap ${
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
