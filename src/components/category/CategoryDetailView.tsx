import React, { useState } from 'react';
import { Category, Phrase } from '../../types';
import { speechService } from '../../lib/speech';
import { ArrowLeft, Play, Volume2, Star, Share2, Download, Check, Sparkles, HelpCircle, Repeat } from 'lucide-react';

interface CategoryDetailViewProps {
  category: Category;
  phrases: Phrase[];
  favorites: string[];
  isCategoryDownloaded: boolean;
  onBack: () => void;
  onToggleFavorite: (phraseId: string) => void;
  onToggleDownloadCategory: (categoryId: string) => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  category,
  phrases,
  favorites,
  isCategoryDownloaded,
  onBack,
  onToggleFavorite,
  onToggleDownloadCategory,
}) => {
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);
  const [isSlowMode, setIsSlowMode] = useState<boolean>(false);
  const [autoRepeat, setAutoRepeat] = useState<boolean>(false);
  const [activeTipId, setActiveTipId] = useState<string | null>(null);
  const [copiedPhraseId, setCopiedPhraseId] = useState<string | null>(null);

  const categoryPhrases = phrases.filter((p) => p.categoryId === category.id);

  const handlePlayAudio = (phrase: Phrase) => {
    setPlayingPhraseId(phrase.id);
    const speed = isSlowMode ? 0.6 : 1.0;

    const play = () => {
      speechService.speak(phrase.english, speed, () => {
        if (autoRepeat) {
          setTimeout(play, 800);
        } else {
          setPlayingPhraseId(null);
        }
      });
    };

    play();
  };

  const handleStopAudio = () => {
    speechService.cancel();
    setPlayingPhraseId(null);
  };

  const handleShare = (phrase: Phrase) => {
    const textToShare = `${phrase.english}\n(${phrase.portuguese})\nFonética: ${phrase.phonetic}\n- Via Inglês de Bolso`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Frase em Inglês de Bolso',
        text: textToShare,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(textToShare);
      setCopiedPhraseId(phrase.id);
      setTimeout(() => setCopiedPhraseId(null), 2000);
    }
  };

  return (
    <div className="space-y-4 px-4 pt-4 pb-8 animate-fade-in">
      {/* Category Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all flex items-center gap-1 text-sm font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        <button
          onClick={() => onToggleDownloadCategory(category.id)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            isCategoryDownloaded
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isCategoryDownloaded ? 'Offline Baixado' : 'Baixar Offline'}</span>
        </button>
      </div>

      {/* Hero Category Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{category.icon}</span>
          <div>
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              {category.name}
            </h2>
            <p className="text-xs text-slate-300">{category.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800 text-xs">
          <span className="text-slate-400 font-medium">
            {categoryPhrases.length} frases essenciais
          </span>

          {/* Audio Controls Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSlowMode(!isSlowMode)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                isSlowMode 
                  ? 'bg-gold-400 text-slate-950 shadow-gold-glow' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🐢 Lento (0.6x)
            </button>

            <button
              onClick={() => setAutoRepeat(!autoRepeat)}
              className={`p-1.5 rounded-lg transition-all ${
                autoRepeat 
                  ? 'bg-gold-400 text-slate-950' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
              title="Repetir áudio automaticamente"
            >
              <Repeat className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Phrase List */}
      <div className="space-y-3">
        {categoryPhrases.map((phrase, index) => {
          const isFav = favorites.includes(phrase.id);
          const isPlaying = playingPhraseId === phrase.id;
          const showTip = activeTipId === phrase.id;
          const isCopied = copiedPhraseId === phrase.id;

          return (
            <div
              key={phrase.id}
              className={`bg-white border rounded-2xl p-4 shadow-card-soft transition-all duration-200 ${
                isPlaying ? 'border-gold-400 ring-2 ring-gold-400/20 bg-gold-50/20' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              {/* Phrase Header */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-0.5">
                    Frase #{index + 1}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {phrase.english}
                  </h3>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onToggleFavorite(phrase.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-gold-500 transition-colors"
                    title={isFav ? 'Remover dos favoritos' : 'Favoritar'}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        isFav ? 'text-gold-500 fill-gold-400' : 'stroke-[1.75px]'
                      }`}
                    />
                  </button>

                  <button
                    onClick={() => handleShare(phrase)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 transition-colors"
                    title="Compartilhar"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Portuguese Translation */}
              <p className="text-sm font-semibold text-slate-700 mb-2">
                {phrase.portuguese}
              </p>

              {/* Phonetic Pronunciation Guide */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-xl px-3 py-2 text-xs font-mono text-slate-800 flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-gold-600 font-bold text-[10px] uppercase tracking-wider font-sans">
                    Pronúncia:
                  </span>
                  <span>{phrase.phonetic}</span>
                </div>

                {phrase.tip && (
                  <button
                    onClick={() => setActiveTipId(showTip ? null : phrase.id)}
                    className="text-slate-400 hover:text-gold-600 transition-colors"
                    title="Ver dica cultural/uso"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Cultural/Usage Tip Dropdown */}
              {showTip && phrase.tip && (
                <div className="mb-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{phrase.tip}</span>
                </div>
              )}

              {/* Audio Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => (isPlaying ? handleStopAudio() : handlePlayAudio(phrase))}
                  className={`flex-1 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isPlaying
                      ? 'bg-slate-900 text-gold-400 shadow-md animate-pulse'
                      : 'bg-gold-400 hover:bg-gold-300 text-slate-950 shadow-gold-glow active:scale-98'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Tocando ({isSlowMode ? 'Lento 0.6x' : 'Normal 1.0x'})...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Ouvir Pronúncia</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
