import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Volume2,
  Turtle,
  Eye,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  AnkiCard,
  AnkiDeck,
  AnkiSettings,
  CardSRSState,
  ReviewRating,
  VoicePreset,
} from '../../types';
import {
  activeSessionStorage,
  calculateNextSRS,
  createInitialCardState,
  getLocalDateString,
  previewIntervals,
} from '../../lib/srs';
import { speechService, VOICE_OPTIONS } from '../../lib/speech';

interface StudySessionViewProps {
  deckId: string;
  deckName: string;
  decks: AnkiDeck[];
  initialQueue: AnkiCard[];
  initialReviewedCount?: number;
  srsMap: Record<string, CardSRSState>;
  settings: AnkiSettings;
  onRateCard: (cardId: string, nextState: CardSRSState, rating: ReviewRating, elapsedSeconds: number) => void;
  onGenerateMoreInSession: (deckId: string) => AnkiCard[];
  onFinish: () => void;
}

export const StudySessionView: React.FC<StudySessionViewProps> = ({
  deckId,
  deckName,
  decks,
  initialQueue,
  initialReviewedCount = 0,
  srsMap,
  settings,
  onRateCard,
  onGenerateMoreInSession,
  onFinish,
}) => {
  const [queue, setQueue] = useState<AnkiCard[]>(initialQueue);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [reviewedCount, setReviewedCount] = useState<number>(initialReviewedCount);
  const [voicePreset, setVoicePreset] = useState<VoicePreset>(() =>
    speechService.getPreset()
  );
  const cardStartTimeRef = useRef<number>(Date.now());

  // Persist remaining queue & progress immediately so closing/reopening resumes exact spot
  useEffect(() => {
    if (queue.length > 0) {
      activeSessionStorage.save({
        deckId,
        queueIds: queue.map((c) => c.id),
        reviewedCount,
        date: getLocalDateString(),
      });
    } else {
      activeSessionStorage.clear();
    }
  }, [deckId, queue, reviewedCount]);

  const currentCard = queue[0] || null;
  const currentDeck = currentCard
    ? decks.find((d) => d.id === currentCard.deckId)
    : null;

  const playAudio = useCallback((text: string, rate: number = 1.0) => {
    setIsPlaying(true);
    speechService.speak(text, rate, () => setIsPlaying(false));
  }, []);

  const handleSelectVoice = (preset: VoicePreset) => {
    setVoicePreset(preset);
    speechService.setPreset(preset);
    if (currentCard) {
      playAudio(currentCard.english, 1.0);
    }
  };

  useEffect(() => {
    if (!currentCard) {
      if (reviewedCount > 0) {
        confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
      }
      return;
    }

    setIsRevealed(false);
    cardStartTimeRef.current = Date.now();

    if (settings.autoPlayAudio) {
      const timer = setTimeout(() => {
        playAudio(currentCard.english, 1.0);
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [currentCard?.id, settings.autoPlayAudio, playAudio]);

  useEffect(() => {
    return () => speechService.cancel();
  }, []);

  const handleRate = useCallback(
    (rating: ReviewRating) => {
      if (!currentCard) return;

      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - cardStartTimeRef.current) / 1000)
      );

      const prevState = srsMap[currentCard.id] || createInitialCardState(currentCard.id);
      const nextState = calculateNextSRS(prevState, rating);

      onRateCard(currentCard.id, nextState, rating, elapsedSeconds);
      setReviewedCount((c) => c + 1);

      setQueue((prevQueue) => {
        const [, ...rest] = prevQueue;
        if (rating === 'again') {
          const insertIdx = Math.min(2, rest.length);
          const updated = [...rest];
          updated.splice(insertIdx, 0, currentCard);
          return updated;
        }
        return rest;
      });
    },
    [currentCard, srsMap, onRateCard]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.code === 'KeyR') {
        e.preventDefault();
        playAudio(currentCard.english, 1.0);
        return;
      }

      if (!isRevealed) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          setIsRevealed(true);
        }
      } else {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, isRevealed, handleRate, playAudio]);

  let newRemaining = 0;
  let learningRemaining = 0;
  let reviewRemaining = 0;
  for (const c of queue) {
    const st = srsMap[c.id]?.status || 'new';
    if (st === 'new') newRemaining += 1;
    else if (st === 'learning') learningRemaining += 1;
    else reviewRemaining += 1;
  }

  if (!currentCard) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 animate-fade-in">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-slate-900">
              Sessão concluída!
            </h2>
            <p className="text-sm text-slate-600">
              {reviewedCount} {reviewedCount === 1 ? 'frase revisada' : 'frases revisadas'}.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <button
              onClick={() => {
                const added = onGenerateMoreInSession(deckId);
                if (added.length > 0) {
                  setQueue(added);
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Gerar +10 frases</span>
            </button>
            <button
              onClick={onFinish}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              Voltar para Baralhos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardState = srsMap[currentCard.id] || createInitialCardState(currentCard.id);
  const intervals = previewIntervals(cardState);

  return (
    <div className="max-w-xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex flex-col animate-fade-in">
      {/* Top Study Bar */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => {
            speechService.cancel();
            onFinish();
          }}
          className="flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-200/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 sm:w-4 sm:h-4" />
          <span>Baralhos</span>
        </button>

        <div className="text-sm font-bold text-slate-700 truncate max-w-[140px] sm:max-w-xs">
          {deckName}
        </div>

        <div className="flex items-center gap-2 text-sm font-extrabold tabular-nums bg-white px-3.5 py-1.5 rounded-full border border-slate-200">
          <span className="text-blue-600">{newRemaining}</span>
          <span className="text-slate-300">+</span>
          <span className="text-rose-600">{learningRemaining}</span>
          <span className="text-slate-300">+</span>
          <span className="text-emerald-600">{reviewRemaining}</span>
        </div>
      </div>

      {/* Compact Flashcard */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-7">
        <div className="flex flex-col items-center text-center pt-1 pb-2">
          {currentDeck && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs sm:text-sm font-semibold mb-4">
              <span>{currentDeck.icon}</span>
              <span>{currentDeck.name}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => playAudio(currentCard.english, 1.0)}
            title="Toque para ouvir a frase em inglês"
            className="text-[26px] sm:text-3xl font-extrabold text-slate-900 leading-snug max-w-lg mb-5 text-center cursor-pointer hover:text-blue-700 active:scale-[0.98] transition-all select-none focus:outline-none"
          >
            {currentCard.english}
          </button>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => playAudio(currentCard.english, 1.0)}
              className={`px-5 py-2.5 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2 transition-all border ${
                isPlaying
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
              }`}
            >
              <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
              <span>Ouvir</span>
            </button>

            <button
              onClick={() => playAudio(currentCard.english, 0.7)}
              title="Ouvir devagar (0.7x)"
              className="px-4 py-2.5 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <Turtle className="w-5 h-5 text-slate-600" />
              <span>Devagar</span>
            </button>
          </div>

          {/* 3 Voice Selector (Female & Male) */}
          <div className="flex items-center justify-center gap-1.5 mt-4 bg-slate-100/80 p-1 rounded-xl border border-slate-200/70">
            {VOICE_OPTIONS.map((v) => {
              const active = voicePreset === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectVoice(v.id)}
                  title={v.label}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {v.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Back of Card: Clean Portuguese Translation Only */}
        {isRevealed && (
          <div className="border-t border-slate-200 pt-4 mt-4 text-center animate-fade-in">
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 leading-snug">
              {currentCard.portuguese}
            </p>
          </div>
        )}

        {/* Bottom Action Area */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          {!isRevealed ? (
            <button
              onClick={() => setIsRevealed(true)}
              className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white font-bold text-base flex items-center justify-center gap-2 transition-all"
            >
              <Eye className="w-5 h-5" />
              <span>Mostrar Resposta</span>
            </button>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              <button
                onClick={() => handleRate('again')}
                className="flex flex-col items-center justify-center py-3.5 px-1 rounded-2xl bg-rose-50 hover:bg-rose-100 active:scale-[0.97] border border-rose-200 text-rose-700 transition-all"
              >
                <span className="text-xs font-semibold opacity-80 mb-0.5">
                  {intervals.again}
                </span>
                <span className="text-sm font-extrabold">Errei</span>
              </button>

              <button
                onClick={() => handleRate('hard')}
                className="flex flex-col items-center justify-center py-3.5 px-1 rounded-2xl bg-amber-50 hover:bg-amber-100 active:scale-[0.97] border border-amber-200 text-amber-800 transition-all"
              >
                <span className="text-xs font-semibold opacity-80 mb-0.5">
                  {intervals.hard}
                </span>
                <span className="text-sm font-extrabold">Difícil</span>
              </button>

              <button
                onClick={() => handleRate('good')}
                className="flex flex-col items-center justify-center py-3.5 px-1 rounded-2xl bg-emerald-50 hover:bg-emerald-100 active:scale-[0.97] border border-emerald-200 text-emerald-700 transition-all"
              >
                <span className="text-xs font-semibold opacity-80 mb-0.5">
                  {intervals.good}
                </span>
                <span className="text-sm font-extrabold">Bom</span>
              </button>

              <button
                onClick={() => handleRate('easy')}
                className="flex flex-col items-center justify-center py-3.5 px-1 rounded-2xl bg-blue-50 hover:bg-blue-100 active:scale-[0.97] border border-blue-200 text-blue-700 transition-all"
              >
                <span className="text-xs font-semibold opacity-80 mb-0.5">
                  {intervals.easy}
                </span>
                <span className="text-sm font-extrabold">Fácil</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
