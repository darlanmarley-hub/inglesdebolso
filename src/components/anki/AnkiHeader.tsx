import React from 'react';
import { Bell, BellRing, Volume2, VolumeX } from 'lucide-react';
import { AnkiSettings } from '../../types';

export type AnkiTab = 'decks' | 'youtube' | 'study' | 'browser' | 'stats';

interface AnkiHeaderProps {
  activeTab: AnkiTab;
  onSelectTab: (tab: AnkiTab) => void;
  settings: AnkiSettings;
  onToggleAutoPlay: () => void;
  onOpenReminderSettings: () => void;
  dueTodayCount: number;
}

export const AnkiHeader: React.FC<AnkiHeaderProps> = ({
  activeTab,
  onSelectTab,
  settings,
  onToggleAutoPlay,
  onOpenReminderSettings,
  dueTodayCount,
}) => {
  const tabs: { id: AnkiTab; label: string }[] = [
    { id: 'decks', label: 'Baralhos' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'study', label: 'Aprofundar' },
    { id: 'browser', label: 'Painel' },
    { id: 'stats', label: 'Estatísticas' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#f3f4f6]/95 backdrop-blur border-b border-slate-200 px-3 sm:px-6 py-3">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
        {/* Brand */}
        <div className="w-full sm:w-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
              IB
            </div>
            <span className="font-bold text-slate-800 text-sm tracking-tight">
              Inglês de Bolso
            </span>
          </div>

          {/* Mobile quick icons */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              onClick={onToggleAutoPlay}
              title={settings.autoPlayAudio ? 'Áudio automático ligado' : 'Áudio automático desligado'}
              className={`p-1.5 rounded-lg border text-xs transition-colors ${
                settings.autoPlayAudio
                  ? 'bg-white border-slate-200 text-blue-600'
                  : 'bg-slate-100 border-slate-200 text-slate-400'
              }`}
            >
              {settings.autoPlayAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenReminderSettings}
              title="Lembrete diário"
              className={`p-1.5 rounded-lg border text-xs transition-colors relative ${
                settings.reminderEnabled
                  ? 'bg-white border-amber-200 text-amber-600'
                  : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              {settings.reminderEnabled ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
              {dueTodayCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
          </div>
        </div>

        {/* Centered Anki Pill Navigation */}
        <nav className="flex items-center bg-white border border-slate-200/90 rounded-full p-1 shadow-sm">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop quick icons */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onToggleAutoPlay}
            title={settings.autoPlayAudio ? 'Áudio automático ligado' : 'Áudio automático desligado'}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              settings.autoPlayAudio
                ? 'bg-white border-slate-200 text-blue-600 hover:bg-blue-50'
                : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {settings.autoPlayAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>Áudio</span>
          </button>
          <button
            onClick={onOpenReminderSettings}
            title="Configurar lembrete diário"
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors relative ${
              settings.reminderEnabled
                ? 'bg-amber-50 border-amber-200 text-amber-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {settings.reminderEnabled ? <BellRing className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
            <span>Lembrete</span>
          </button>
        </div>
      </div>
    </header>
  );
};
