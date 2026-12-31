import React, { useState } from 'react';
import { Settings, Play, Plus, RotateCcw, X } from 'lucide-react';
import {
  AnkiCard,
  AnkiDeck,
  AnkiSettings,
  CardSRSState,
  DailyStudyLog,
} from '../../types';
import { getDeckCounts, getLocalDateString } from '../../lib/srs';

interface DecksViewProps {
  decks: AnkiDeck[];
  cards: AnkiCard[];
  srsMap: Record<string, CardSRSState>;
  logs: Record<string, DailyStudyLog>;
  settings: AnkiSettings;
  onStartDeck: (deckId: string) => void;
  onResetDeck: (deckId: string) => void;
  onGenerateMore: (deckId: string) => number;
  onUpdateSettings: (updated: AnkiSettings) => void;
}

export const DecksView: React.FC<DecksViewProps> = ({
  decks,
  cards,
  srsMap,
  logs,
  settings,
  onStartDeck,
  onResetDeck,
  onGenerateMore,
  onUpdateSettings,
}) => {
  const [optionsDeck, setOptionsDeck] = useState<AnkiDeck | null>(null);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string>('');

  const today = getLocalDateString();
  const todayLog = logs[today];
  const studiedToday = todayLog?.cardsStudied || 0;
  const secondsToday = todayLog?.timeSeconds || 0;
  const avgSecPerCard = studiedToday > 0 ? Math.round(secondsToday / studiedToday) : 0;

  const totalCounts = getDeckCounts('all', cards, srsMap, settings.newCardsPerDay, today);

  const handleGenerate = (deckId: string) => {
    const added = onGenerateMore(deckId);
    if (added > 0) {
      setToastMsg(`+${added} novas frases adicionadas!`);
    } else {
      setToastMsg('Todas as variações deste baralho já foram adicionadas.');
    }
    setTimeout(() => setToastMsg(''), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto px-3.5 sm:px-6 py-5 sm:py-6 animate-fade-in">
      {/* Compact Top Action */}
      {totalCounts.totalDue > 0 && (
        <div className="flex justify-end mb-4">
          <button
            onClick={() => onStartDeck('all')}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-2xl sm:rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Estudar Tudo Misturado ({totalCounts.totalDue})</span>
          </button>
        </div>
      )}

      {toastMsg && (
        <div className="mb-3 text-center text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-2.5 px-3">
          {toastMsg}
        </div>
      )}

      {/* Anki Decks Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="grid grid-cols-[1fr_48px_68px_58px_36px] sm:grid-cols-[1fr_68px_78px_68px_40px] items-center px-4 sm:px-5 py-3.5 border-b border-slate-200 text-xs sm:text-sm font-bold text-slate-700 bg-slate-50/70">
          <div>Baralho</div>
          <div className="text-center">Novo</div>
          <div className="text-center">Aprender</div>
          <div className="text-center">Revisar</div>
          <div></div>
        </div>

        <div className="divide-y divide-slate-100">
          {decks.map((deck) => {
            const counts = getDeckCounts(
              deck.id,
              cards,
              srsMap,
              settings.newCardsPerDay,
              today
            );
            const hasDue = counts.totalDue > 0;

            return (
              <div
                key={deck.id}
                onClick={() => hasDue && onStartDeck(deck.id)}
                className={`grid grid-cols-[1fr_48px_68px_58px_36px] sm:grid-cols-[1fr_68px_78px_68px_40px] items-center px-4 sm:px-5 py-4 sm:py-3.5 transition-colors ${
                  hasDue
                    ? 'hover:bg-slate-100/80 cursor-pointer active:bg-slate-200/60'
                    : 'opacity-60 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <span className="text-xl sm:text-lg shrink-0">{deck.icon}</span>
                  <span className="font-bold text-slate-800 text-[15px] sm:text-sm truncate">
                    {deck.name}
                  </span>
                </div>

                <div
                  className={`text-center font-extrabold text-base sm:text-sm tabular-nums ${
                    counts.newCount > 0 ? 'text-blue-600' : 'text-slate-300'
                  }`}
                >
                  {counts.newCount}
                </div>

                <div
                  className={`text-center font-extrabold text-base sm:text-sm tabular-nums ${
                    counts.learningCount > 0 ? 'text-rose-600' : 'text-slate-300'
                  }`}
                >
                  {counts.learningCount}
                </div>

                <div
                  className={`text-center font-extrabold text-base sm:text-sm tabular-nums ${
                    counts.reviewCount > 0 ? 'text-emerald-600' : 'text-slate-300'
                  }`}
                >
                  {counts.reviewCount}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmReset(false);
                      setOptionsDeck(deck);
                    }}
                    title="Opções do baralho"
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
                  >
                    <Settings className="w-5 h-5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Anki Footer Counter */}
      <div className="mt-6 text-center">
        <p className="text-sm text-slate-600 font-medium">
          Estudado(s) <span className="font-bold text-slate-800">{studiedToday}</span>{' '}
          {studiedToday === 1 ? 'cartão' : 'cartões'} em{' '}
          <span className="font-bold text-slate-800">{secondsToday}</span>{' '}
          {secondsToday === 1 ? 'segundo' : 'segundos'} hoje ({avgSecPerCard}s/card)
        </p>
      </div>

      {/* Deck Options Modal */}
      {optionsDeck && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setOptionsDeck(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-sm p-5 space-y-4 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{optionsDeck.icon}</span>
                <h3 className="font-bold text-slate-900 text-base">{optionsDeck.name}</h3>
              </div>
              <button
                onClick={() => setOptionsDeck(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Novos cartões por dia
              </label>
              <div className="flex items-center gap-2">
                {[10, 15, 20, 30, 50].map((num) => (
                  <button
                    key={num}
                    onClick={() =>
                      onUpdateSettings({ ...settings, newCardsPerDay: num })
                    }
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      settings.newCardsPerDay === num
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  const id = optionsDeck.id;
                  setOptionsDeck(null);
                  handleGenerate(id);
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Gerar +10 frases neste baralho</span>
              </button>

              {!confirmReset ? (
                <button
                  onClick={() => setConfirmReset(true)}
                  className="w-full py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Zerar progresso</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    onResetDeck(optionsDeck.id);
                    setOptionsDeck(null);
                  }}
                  className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                >
                  Confirmar: zerar agora
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
