import React, { useState } from 'react';
import { Exercise, UserProfile } from '../../types';
import { speechService } from '../../lib/speech';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Award, Play, RotateCcw, Flame, Sparkles, Volume2, ArrowRight } from 'lucide-react';

interface ExercisesViewProps {
  exercises: Exercise[];
  profile: UserProfile;
  onCompleteExerciseSession: (xpEarned: number) => void;
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  exercises,
  profile,
  onCompleteExerciseSession,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [scrambledSelected, setScrambledSelected] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentExercise = exercises[currentIndex] || exercises[0];

  const handlePlayAudio = () => {
    if (currentExercise.audioText) {
      speechService.speak(currentExercise.audioText, 0.85);
    }
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
  };

  const handleToggleScrambleWord = (word: string) => {
    if (isAnswered) return;
    if (scrambledSelected.includes(word)) {
      setScrambledSelected(scrambledSelected.filter((w) => w !== word));
    } else {
      setScrambledSelected([...scrambledSelected, word]);
    }
  };

  const handleCheckAnswer = () => {
    if (isAnswered) return;

    let userAns = '';
    if (currentExercise.type === 'scramble') {
      userAns = scrambledSelected.join(' ');
    } else {
      userAns = selectedOption || '';
    }

    if (!userAns) return;

    const correct = userAns.trim().toLowerCase() === currentExercise.correctAnswer.trim().toLowerCase();
    setIsCorrect(correct);
    setIsAnswered(true);

    if (correct) {
      setScore((prev) => prev + 20);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleNextExercise = () => {
    if (currentIndex + 1 < exercises.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setScrambledSelected([]);
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      setIsFinished(true);
      onCompleteExerciseSession(score + (isCorrect ? 20 : 0));
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScrambledSelected([]);
    setIsAnswered(false);
    setIsCorrect(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="space-y-5 px-4 pt-4 pb-8 animate-fade-in">
      {/* Header Stats */}
      <div className="bg-slate-900 text-white rounded-3xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gold-400/20 border border-gold-400/30 flex items-center justify-center text-gold-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm text-white">Treino Prático de Bolso</h2>
            <p className="text-[11px] text-slate-300">Responda para ganhar XP e manter sua sequência</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-gold-400 text-slate-950 font-black text-xs">
            +{score} XP
          </span>
        </div>
      </div>

      {isFinished ? (
        /* Round Finished Summary Screen */
        <div className="bg-white border border-slate-100 rounded-3xl p-6 text-center space-y-4 shadow-card-soft">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-2xl font-black shadow-md">
            🎉
          </div>

          <h3 className="text-xl font-extrabold text-slate-900">
            Sessão Concluída com Sucesso!
          </h3>

          <p className="text-xs text-slate-600 max-w-xs mx-auto">
            Você completou todos os exercícios e fortaleceu seu vocabulário de viagem.
          </p>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex items-center justify-around">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">XP Ganhos</span>
              <span className="text-xl font-black text-gold-600">+{score} XP</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Sequência</span>
              <span className="text-xl font-black text-slate-900">{profile.streakDays} dias</span>
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="w-full py-3 rounded-2xl bg-gold-400 hover:bg-gold-300 text-slate-950 font-black text-sm shadow-gold-glow flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Refazer Treino</span>
          </button>
        </div>
      ) : (
        /* Active Exercise Card */
        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-card-soft space-y-4">
          {/* Progress bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
            <span>Exercício {currentIndex + 1} de {exercises.length}</span>
            <span className="text-gold-600 uppercase tracking-wider text-[10px]">
              {currentExercise.type.toUpperCase()}
            </span>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-400 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div>
            <h3 className="text-base font-extrabold text-slate-900 leading-snug">
              {currentExercise.question}
            </h3>
            {currentExercise.promptPortuguese && (
              <p className="text-xs font-semibold text-slate-500 mt-1">
                "{currentExercise.promptPortuguese}"
              </p>
            )}
          </div>

          {/* Special UI based on Exercise Type */}
          {currentExercise.type === 'listen' && (
            <div className="bg-gold-50 border border-gold-200 p-4 rounded-2xl flex flex-col items-center gap-2 text-center">
              <button
                onClick={handlePlayAudio}
                className="w-14 h-14 rounded-full bg-gold-400 text-slate-950 flex items-center justify-center shadow-gold-glow hover:scale-105 active:scale-95 transition-all"
              >
                <Volume2 className="w-7 h-7 fill-current" />
              </button>
              <span className="text-xs font-bold text-slate-800">
                Clique para ouvir o áudio em inglês
              </span>
            </div>
          )}

          {currentExercise.type === 'complete' && currentExercise.englishContext && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
              <p className="text-base font-mono font-bold text-slate-800">
                "{currentExercise.englishContext}"
              </p>
            </div>
          )}

          {/* Options List (for translation, complete, listen) */}
          {currentExercise.options && (
            <div className="space-y-2">
              {currentExercise.options.map((opt, idx) => {
                const isSelected = selectedOption === opt;
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                if (isAnswered) {
                  if (opt.toLowerCase() === currentExercise.correctAnswer.toLowerCase()) {
                    btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-red-100 border-red-500 text-red-950 font-bold';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-slate-900 border-slate-900 text-gold-400 font-bold shadow-md';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* Word Scramble Assembly UI */}
          {currentExercise.type === 'scramble' && currentExercise.scrambleWords && (
            <div className="space-y-3">
              {/* Selected Words Area */}
              <div className="min-h-[56px] p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap gap-2 items-center">
                {scrambledSelected.length === 0 ? (
                  <span className="text-xs text-slate-400 font-medium italic">
                    Toque nas palavras abaixo para montar a frase...
                  </span>
                ) : (
                  scrambledSelected.map((word, wIdx) => (
                    <button
                      key={wIdx}
                      onClick={() => handleToggleScrambleWord(word)}
                      disabled={isAnswered}
                      className="px-3 py-1.5 rounded-xl bg-gold-400 text-slate-950 text-xs font-extrabold shadow-xs"
                    >
                      {word}
                    </button>
                  ))
                )}
              </div>

              {/* Scramble Pool */}
              <div className="flex flex-wrap gap-2">
                {currentExercise.scrambleWords.map((word, pIdx) => {
                  const isUsed = scrambledSelected.includes(word);
                  return (
                    <button
                      key={pIdx}
                      onClick={() => handleToggleScrambleWord(word)}
                      disabled={isAnswered || isUsed}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                        isUsed
                          ? 'bg-slate-100 text-slate-300 border-slate-100 opacity-40 cursor-not-allowed'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Answer Feedback Alert */}
          {isAnswered && (
            <div
              className={`p-4 rounded-2xl border text-xs flex items-start gap-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-red-50 border-red-300 text-red-950'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-extrabold">
                  {isCorrect ? 'Resposta Correta! (+20 XP)' : 'Ainda não foi dessa vez!'}
                </p>
                <p className="mt-0.5 opacity-90">{currentExercise.explanation}</p>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2">
            {!isAnswered ? (
              <button
                onClick={handleCheckAnswer}
                disabled={
                  currentExercise.type === 'scramble'
                    ? scrambledSelected.length === 0
                    : !selectedOption
                }
                className="w-full py-3 rounded-2xl bg-gold-400 hover:bg-gold-300 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black text-xs shadow-gold-glow transition-all active:scale-98"
              >
                Verificar Resposta
              </button>
            ) : (
              <button
                onClick={handleNextExercise}
                className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-gold-400 font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>Próxima Pergunta</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
