import React, { useState } from 'react';
import { Flame, Clock, BookOpen, Bell, CheckCircle2 } from 'lucide-react';
import {
  AnkiCard,
  AnkiSettings,
  CardSRSState,
  DailyStudyLog,
} from '../../types';
import { addDaysToDateString, getLocalDateString } from '../../lib/srs';

interface StatsViewProps {
  cards: AnkiCard[];
  srsMap: Record<string, CardSRSState>;
  logs: Record<string, DailyStudyLog>;
  streak: number;
  settings: AnkiSettings;
  onUpdateSettings: (updated: AnkiSettings) => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
  cards,
  srsMap,
  logs,
  streak,
  settings,
  onUpdateSettings,
}) => {
  const [notifStatus, setNotifStatus] = useState<string>('');
  const today = getLocalDateString();
  const todayLog = logs[today];

  // Breakdown of all cards
  let newTotal = 0;
  let learningTotal = 0;
  let youngTotal = 0; // interval < 7 days
  let matureTotal = 0; // interval >= 7 days

  for (const c of cards) {
    const st = srsMap[c.id];
    if (!st || st.status === 'new') {
      newTotal += 1;
    } else if (st.status === 'learning') {
      learningTotal += 1;
    } else if (st.interval >= 7) {
      matureTotal += 1;
    } else {
      youngTotal += 1;
    }
  }

  // Last 7 days chart data
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const offset = idx - 6;
    const dateStr = addDaysToDateString(today, offset);
    const log = logs[dateStr];
    const [, m, d] = dateStr.split('-');
    return {
      dateStr,
      label: `${d}/${m}`,
      count: log?.cardsStudied || 0,
    };
  });

  const maxDayCount = Math.max(5, ...last7Days.map((d) => d.count));

  const handleToggleReminder = async () => {
    if (!settings.reminderEnabled) {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          setNotifStatus('Notificações do navegador ativadas!');
          onUpdateSettings({ ...settings, reminderEnabled: true });
        } else {
          setNotifStatus('Permissão de notificação negada no navegador, mas o lembrete visual no app continuará ativo.');
          onUpdateSettings({ ...settings, reminderEnabled: true });
        }
      } else {
        onUpdateSettings({ ...settings, reminderEnabled: true });
      }
    } else {
      onUpdateSettings({ ...settings, reminderEnabled: false });
      setNotifStatus('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-6 py-6 space-y-5 animate-fade-in">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-1">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Hoje</span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {todayLog?.cardsStudied || 0}
          </div>
          <div className="text-[11px] text-slate-400">cartões estudados</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-1">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tempo</span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {todayLog?.timeSeconds || 0}s
          </div>
          <div className="text-[11px] text-slate-400">tempo hoje</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-1">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Sequência</span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {streak}
          </div>
          <div className="text-[11px] text-slate-400">
            {streak === 1 ? 'dia seguido' : 'dias seguidos'}
          </div>
        </div>
      </div>

      {/* 7-Day Activity Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-4">
          Revisões nos últimos 7 dias
        </h3>
        <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
          {last7Days.map((day) => {
            const heightPct = Math.round((day.count / maxDayCount) * 100);
            const isToday = day.dateStr === today;
            return (
              <div key={day.dateStr} className="flex flex-col items-center h-full justify-end gap-1.5">
                <span className="text-[10px] font-bold text-slate-500 tabular-nums">
                  {day.count > 0 ? day.count : ''}
                </span>
                <div className="w-full max-w-[32px] bg-slate-100 rounded-t-lg h-20 flex items-end overflow-hidden">
                  <div
                    style={{ height: `${Math.max(day.count > 0 ? 12 : 0, heightPct)}%` }}
                    className={`w-full rounded-t-lg transition-all ${
                      isToday ? 'bg-blue-600' : 'bg-sky-400'
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-semibold ${
                    isToday ? 'text-blue-600 font-bold' : 'text-slate-400'
                  }`}
                >
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Card Maturity Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900">
          Situação do seu vocabulário ({cards.length} frases)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
            <div className="text-lg font-extrabold text-blue-700 tabular-nums">{newTotal}</div>
            <div className="text-[11px] font-semibold text-blue-600">Novos</div>
          </div>
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-3">
            <div className="text-lg font-extrabold text-rose-700 tabular-nums">{learningTotal}</div>
            <div className="text-[11px] font-semibold text-rose-600">Aprendendo</div>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
            <div className="text-lg font-extrabold text-amber-700 tabular-nums">{youngTotal}</div>
            <div className="text-[11px] font-semibold text-amber-600">Em revisão</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
            <div className="text-lg font-extrabold text-emerald-700 tabular-nums">{matureTotal}</div>
            <div className="text-[11px] font-semibold text-emerald-600">Memorizados (7d+)</div>
          </div>
        </div>
      </div>

      {/* Daily Reminder Settings */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Lembrete Diário de Revisão</h3>
              <p className="text-xs text-slate-500">
                Receba um aviso para revisar suas frases todo dia.
              </p>
            </div>
          </div>

          <button
            onClick={handleToggleReminder}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              settings.reminderEnabled
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {settings.reminderEnabled ? 'Ativado' : 'Ativar'}
          </button>
        </div>

        {settings.reminderEnabled && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium">Horário preferido do lembrete:</span>
            <input
              type="time"
              value={settings.reminderTime}
              onChange={(e) =>
                onUpdateSettings({ ...settings, reminderTime: e.target.value })
              }
              className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-slate-800"
            />
          </div>
        )}

        {notifStatus && (
          <p className="text-xs text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{notifStatus}</span>
          </p>
        )}
      </div>
    </div>
  );
};
