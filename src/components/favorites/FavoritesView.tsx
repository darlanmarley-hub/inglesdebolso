import React, { useState } from 'react';
import { Phrase, Category, Dialogue } from '../../types';
import { speechService } from '../../lib/speech';
import { Star, Play, Volume2, Trash2, Download, Headphones, ArrowRight } from 'lucide-react';

interface FavoritesViewProps {
  phrases: Phrase[];
  categories: Category[];
  dialogues: Dialogue[];
  favoriteIds: string[];
  downloadedCategoryIds: string[];
  onToggleFavorite: (phraseId: string) => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectDialogue: (dialogueId: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  phrases,
  categories,
  dialogues,
  favoriteIds,
  downloadedCategoryIds,
  onToggleFavorite,
  onSelectCategory,
  onSelectDialogue,
}) => {
  const [activeTab, setActiveTab] = useState<'phrases' | 'offline'>('phrases');
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);

  const favPhrases = phrases.filter((p) => favoriteIds.includes(p.id));
  const offlineCats = categories.filter((c) => downloadedCategoryIds.includes(c.id));

  const handlePlayAudio = (phrase: Phrase) => {
    setPlayingPhraseId(phrase.id);
    speechService.speak(phrase.english, 0.9, () => {
      setPlayingPhraseId(null);
    });
  };

  return (
    <div className="space-y-5 px-4 pt-4 pb-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Star className="w-6 h-6 text-gold-500 fill-gold-400" />
            <span>Seus Salvos</span>
          </h2>
          <p className="text-xs text-slate-500">Frases e categorias offline</p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('phrases')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'phrases'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Frases ({favPhrases.length})
          </button>
          <button
            onClick={() => setActiveTab('offline')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'offline'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Offline ({offlineCats.length})
          </button>
        </div>
      </div>

      {activeTab === 'phrases' ? (
        favPhrases.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center space-y-3 shadow-card-soft">
            <div className="w-14 h-14 rounded-full bg-gold-50 text-gold-500 mx-auto flex items-center justify-center text-2xl">
              ⭐
            </div>
            <h3 className="font-extrabold text-base text-slate-900">Nenhuma frase favorita ainda</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Ao estudar as categorias, clique na estrela ao lado de qualquer frase para salvar aqui.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {favPhrases.map((phrase) => {
              const isPlaying = playingPhraseId === phrase.id;

              return (
                <div
                  key={phrase.id}
                  className="bg-white border border-slate-100 rounded-2xl p-4 shadow-card-soft space-y-2 hover:border-gold-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">{phrase.english}</h4>
                      <p className="text-xs font-semibold text-slate-600">{phrase.portuguese}</p>
                    </div>

                    <button
                      onClick={() => onToggleFavorite(phrase.id)}
                      className="p-1.5 rounded-xl text-gold-500 hover:bg-gold-50"
                      title="Remover"
                    >
                      <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                    </button>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-xl text-[11px] font-mono text-slate-700 flex items-center justify-between">
                    <span>🗣️ {phrase.phonetic}</span>
                    <button
                      onClick={() => handlePlayAudio(phrase)}
                      className="px-2.5 py-1 rounded-lg bg-gold-400 text-slate-950 font-bold text-[10px] flex items-center gap-1 shadow-xs"
                    >
                      {isPlaying ? <Volume2 className="w-3 h-3 animate-pulse" /> : <Play className="w-3 h-3 fill-current" />}
                      <span>{isPlaying ? 'Tocando' : 'Ouvir'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Offline Tab */
        <div className="space-y-3">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900 flex items-start gap-2.5">
            <Download className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-extrabold">Modo 100% Offline</h4>
              <p className="opacity-90">
                Estas categorias estão salvas localmente no seu dispositivo e funcionam sem conexão com a internet durante voos e viagens.
              </p>
            </div>
          </div>

          {offlineCats.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="bg-white border border-slate-100 rounded-2xl p-4 shadow-card-soft hover:shadow-md transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{cat.icon}</span>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{cat.name}</h4>
                  <p className="text-xs text-slate-500">{cat.phraseCount} frases baixadas</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                <span>Pronto</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
