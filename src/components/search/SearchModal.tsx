import React, { useState } from 'react';
import { Phrase, Category } from '../../types';
import { speechService } from '../../lib/speech';
import { Search, X, Play, Volume2, Star, ChevronRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  phrases: Phrase[];
  categories: Category[];
  favorites: string[];
  onClose: () => void;
  onSelectCategory: (categoryId: string) => void;
  onToggleFavorite: (phraseId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  phrases,
  categories,
  favorites,
  onClose,
  onSelectCategory,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState<string>('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  const matchedPhrases = normalizedQuery
    ? phrases.filter(
        (p) =>
          p.english.toLowerCase().includes(normalizedQuery) ||
          p.portuguese.toLowerCase().includes(normalizedQuery) ||
          p.phonetic.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const matchedCategories = normalizedQuery
    ? categories.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedQuery) ||
          c.description.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const handlePlayAudio = (phrase: Phrase) => {
    setPlayingId(phrase.id);
    speechService.speak(phrase.english, 0.9, () => {
      setPlayingId(null);
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center p-4 pt-12 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-4 space-y-4 shadow-2xl relative border border-slate-100 flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Search className="w-5 h-5 text-gold-600 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por termo em inglês, português..."
            className="flex-1 text-sm font-semibold text-slate-900 focus:outline-none placeholder:text-slate-400"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {!query ? (
            <div className="text-center py-8 text-slate-400 text-xs space-y-2">
              <span className="text-2xl block">🔍</span>
              <p>Digite termos como "aeroporto", "conta", "check-in", "água"...</p>
            </div>
          ) : matchedPhrases.length === 0 && matchedCategories.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              Nenhum resultado encontrado para "{query}"
            </div>
          ) : (
            <>
              {/* Category Results */}
              {matchedCategories.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    Categorias Encontradas
                  </span>
                  {matchedCategories.map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        onClose();
                      }}
                      className="p-3 bg-gold-50 border border-gold-200 rounded-2xl flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{cat.icon}</span>
                        <div>
                          <h4 className="font-bold text-xs text-slate-900">{cat.name}</h4>
                          <p className="text-[10px] text-slate-500">{cat.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Phrase Results */}
              {matchedPhrases.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    Frases Encontradas ({matchedPhrases.length})
                  </span>
                  {matchedPhrases.map((phrase) => {
                    const isFav = favorites.includes(phrase.id);
                    const isPlaying = playingId === phrase.id;

                    return (
                      <div
                        key={phrase.id}
                        className="bg-white border border-slate-100 p-3.5 rounded-2xl space-y-1.5 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-extrabold text-sm text-slate-900">
                              {phrase.english}
                            </h4>
                            <p className="text-xs font-semibold text-slate-600">
                              {phrase.portuguese}
                            </p>
                          </div>
                          <button
                            onClick={() => onToggleFavorite(phrase.id)}
                            className="p-1 text-slate-400 hover:text-gold-500"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                isFav ? 'text-gold-500 fill-gold-400' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px] pt-1">
                          <span className="font-mono text-slate-500">🗣️ {phrase.phonetic}</span>
                          <button
                            onClick={() => handlePlayAudio(phrase)}
                            className="px-2.5 py-1 rounded-lg bg-gold-400 text-slate-950 font-bold text-[10px] flex items-center gap-1"
                          >
                            {isPlaying ? (
                              <Volume2 className="w-3 h-3 animate-pulse" />
                            ) : (
                              <Play className="w-3 h-3 fill-current" />
                            )}
                            <span>{isPlaying ? 'Tocando' : 'Ouvir'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
