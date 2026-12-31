import React, { useState, useMemo } from 'react';
import { Search, Volume2, Calendar } from 'lucide-react';
import { AnkiCard, AnkiDeck, CardSRSState, CardStatus } from '../../types';
import { speechService } from '../../lib/speech';
import { getLocalDateString } from '../../lib/srs';

interface BrowserViewProps {
  decks: AnkiDeck[];
  cards: AnkiCard[];
  srsMap: Record<string, CardSRSState>;
}

export const BrowserView: React.FC<BrowserViewProps> = ({
  decks,
  cards,
  srsMap,
}) => {
  const [query, setQuery] = useState<string>('');
  const [selectedDeckId, setSelectedDeckId] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | CardStatus>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const today = getLocalDateString();

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (selectedDeckId !== 'all' && card.deckId !== selectedDeckId) {
        return false;
      }
      const status: CardStatus = srsMap[card.id]?.status || 'new';
      if (statusFilter !== 'all' && status !== statusFilter) {
        return false;
      }
      if (q) {
        return (
          card.english.toLowerCase().includes(q) ||
          card.portuguese.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [cards, srsMap, selectedDeckId, statusFilter, query]);

  const handlePlay = (card: AnkiCard) => {
    setPlayingId(card.id);
    speechService.speak(card.english, 1.0, () => setPlayingId(null));
  };

  const getStatusBadge = (cardId: string) => {
    const state = srsMap[cardId];
    if (!state || state.status === 'new') {
      return (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-600 border border-blue-200">
          Novo
        </span>
      );
    }
    if (state.status === 'learning') {
      return (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
          Aprender
        </span>
      );
    }
    const isDue = state.dueDate <= today;
    return (
      <span
        className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${
          isDue
            ? 'bg-amber-50 text-amber-700 border-amber-200'
            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
        }`}
      >
        {isDue ? 'Revisar hoje' : `Revisão: ${state.dueDate.split('-').reverse().join('/')}`}
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-6 space-y-4 animate-fade-in">
      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar frase em inglês ou português..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedDeckId}
            onChange={(e) => setSelectedDeckId(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="all">Todos os baralhos ({cards.length})</option>
            {decks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.icon} {d.name}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'new', label: 'Novos' },
                { id: 'learning', label: 'Aprender' },
                { id: 'review', label: 'Revisar' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setStatusFilter(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  statusFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="ml-auto text-xs text-slate-400 font-medium">
            {filteredCards.length} {filteredCards.length === 1 ? 'frase' : 'frases'}
          </span>
        </div>
      </div>

      {/* Cards List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {filteredCards.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Nenhuma frase encontrada com esses filtros.
          </div>
        ) : (
          filteredCards.map((card) => {
            const deck = decks.find((d) => d.id === card.deckId);
            const isPlaying = playingId === card.id;
            return (
              <div
                key={card.id}
                className="p-4 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {deck && (
                      <span className="text-[11px] font-semibold text-slate-500">
                        {deck.icon} {deck.name}
                      </span>
                    )}
                    {getStatusBadge(card.id)}
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlay(card)}
                    className="font-bold text-slate-900 hover:text-blue-700 text-base text-left cursor-pointer active:opacity-80 transition-colors block"
                  >
                    {card.english}
                  </button>
                  <p className="text-sm text-slate-600">
                    {card.portuguese}
                  </p>
                  {srsMap[card.id]?.interval > 0 && (
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 pt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>Intervalo atual: {srsMap[card.id].interval} {srsMap[card.id].interval === 1 ? 'dia' : 'dias'}</span>
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handlePlay(card)}
                  title="Ouvir frase"
                  className={`p-3 sm:p-2.5 rounded-xl border shrink-0 transition-colors ${
                    isPlaying
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 border-slate-200'
                  }`}
                >
                  <Volume2 className={`w-5 h-5 sm:w-4 sm:h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
