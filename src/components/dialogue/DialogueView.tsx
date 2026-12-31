import React, { useState } from 'react';
import { Dialogue, DialogueTurn } from '../../types';
import { speechService } from '../../lib/speech';
import { voiceRecorderService } from '../../lib/voiceRecorder';
import { Play, Pause, Mic, Square, Volume2, UserCheck, MessageSquare, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';

interface DialogueViewProps {
  dialogues: Dialogue[];
  selectedDialogueId?: string;
  onBack?: () => void;
}

export const DialogueView: React.FC<DialogueViewProps> = ({
  dialogues,
  selectedDialogueId,
  onBack,
}) => {
  const [activeDialogueId, setActiveDialogueId] = useState<string>(
    selectedDialogueId || dialogues[0]?.id || ''
  );
  const [playingTurnId, setPlayingTurnId] = useState<string | null>(null);
  const [isFullPlaying, setIsFullPlaying] = useState<boolean>(false);
  
  // Voice Recording state
  const [recordingTurnId, setRecordingTurnId] = useState<string | null>(null);
  const [userRecordings, setUserRecordings] = useState<Record<string, string>>({});
  const [playingUserAudioId, setPlayingUserAudioId] = useState<string | null>(null);

  const activeDialogue = dialogues.find((d) => d.id === activeDialogueId) || dialogues[0];

  const handlePlayTurn = (turn: DialogueTurn) => {
    setPlayingTurnId(turn.id);
    speechService.speak(turn.english, 0.9, () => {
      setPlayingTurnId(null);
    });
  };

  const handlePlayFullDialogue = () => {
    if (!activeDialogue) return;
    setIsFullPlaying(true);

    let currentIndex = 0;
    const turns = activeDialogue.turns;

    const playNextTurn = () => {
      if (currentIndex >= turns.length) {
        setIsFullPlaying(false);
        setPlayingTurnId(null);
        return;
      }

      const turn = turns[currentIndex];
      setPlayingTurnId(turn.id);
      
      speechService.speak(turn.english, 0.9, () => {
        currentIndex++;
        setTimeout(playNextTurn, 1000);
      });
    };

    playNextTurn();
  };

  const handleStopAudio = () => {
    speechService.cancel();
    setPlayingTurnId(null);
    setIsFullPlaying(false);
  };

  const handleStartRecording = async (turnId: string) => {
    const started = await voiceRecorderService.start();
    if (started) {
      setRecordingTurnId(turnId);
    } else {
      alert('Não foi possível utilizar o microfone. Verifique as permissões.');
    }
  };

  const handleStopRecording = async (turnId: string) => {
    const audioUrl = await voiceRecorderService.stop();
    setRecordingTurnId(null);
    if (audioUrl) {
      setUserRecordings((prev) => ({ ...prev, [turnId]: audioUrl }));
    }
  };

  const handlePlayUserAudio = (turnId: string) => {
    const audioUrl = userRecordings[turnId];
    if (!audioUrl) return;

    setPlayingUserAudioId(turnId);
    const audio = new Audio(audioUrl);
    audio.play();
    audio.onended = () => setPlayingUserAudioId(null);
  };

  return (
    <div className="space-y-5 px-4 pt-4 pb-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        {onBack && (
          <button
            onClick={onBack}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all flex items-center gap-1 text-sm font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        )}
        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <span>Modo Diálogo Reais</span>
          <span className="px-2 py-0.5 rounded-full bg-gold-400 text-slate-950 text-[10px] font-black">
            Interativo
          </span>
        </h2>
      </div>

      {/* Dialogue Selection Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {dialogues.map((d) => {
          const isActive = d.id === activeDialogue.id;
          return (
            <button
              key={d.id}
              onClick={() => {
                handleStopAudio();
                setActiveDialogueId(d.id);
              }}
              className={`px-3 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-gold-400 shadow-md scale-105'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{d.icon}</span>
              <span>{d.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Dialogue Header & Full Play CTA */}
      <div className="bg-gradient-to-r from-gold-400 via-amber-400 to-amber-500 text-slate-950 rounded-3xl p-5 shadow-gold-glow relative overflow-hidden">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{activeDialogue.icon}</span>
          <div>
            <h3 className="text-lg font-black text-slate-950 leading-tight">
              {activeDialogue.title}
            </h3>
            <p className="text-xs font-semibold text-slate-900/80">
              {activeDialogue.description}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-950/10 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900">
            {activeDialogue.turns.length} falas na conversa
          </span>

          <button
            onClick={isFullPlaying ? handleStopAudio : handlePlayFullDialogue}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 shadow-sm transition-all ${
              isFullPlaying
                ? 'bg-slate-950 text-white animate-pulse'
                : 'bg-slate-950 hover:bg-slate-900 text-gold-400 active:scale-95'
            }`}
          >
            {isFullPlaying ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>Pausar Diálogo</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Ouvir Diálogo Completo</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Turn-by-Turn Conversation View */}
      <div className="space-y-4">
        {activeDialogue.turns.map((turn, index) => {
          const isUserRole = turn.speakerRole === 'user';
          const isTurnPlaying = playingTurnId === turn.id;
          const isRecording = recordingTurnId === turn.id;
          const hasUserAudio = !!userRecordings[turn.id];
          const isPlayingUserAudio = playingUserAudioId === turn.id;

          return (
            <div
              key={turn.id}
              className={`p-4 rounded-3xl border transition-all ${
                isUserRole
                  ? 'bg-white border-gold-300 shadow-sm ml-2'
                  : 'bg-slate-50 border-slate-200/80 mr-2'
              } ${isTurnPlaying ? 'ring-2 ring-gold-400 bg-gold-50/20' : ''}`}
            >
              {/* Speaker Tag */}
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 ${
                    isUserRole
                      ? 'bg-gold-400 text-slate-950'
                      : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  <UserCheck className="w-3 h-3" />
                  {turn.speaker} ({isUserRole ? 'Sua Vez' : 'Interlocutor'})
                </span>

                <span className="text-[10px] text-slate-400 font-bold">
                  Fala #{index + 1}
                </span>
              </div>

              {/* English Phrase */}
              <p className="text-base font-extrabold text-slate-900 leading-snug mb-1">
                "{turn.english}"
              </p>

              {/* Portuguese Translation */}
              <p className="text-xs font-semibold text-slate-600 mb-2">
                {turn.portuguese}
              </p>

              {/* Phonetics */}
              <p className="text-[11px] font-mono text-slate-500 bg-white/80 p-2 rounded-xl border border-slate-100 mb-3">
                🗣️ {turn.phonetic}
              </p>

              {/* Actions & Voice Recording comparison */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                {/* Audio reference playback button */}
                <button
                  onClick={() => (isTurnPlaying ? handleStopAudio() : handlePlayTurn(turn))}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-gold-400 font-bold flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isTurnPlaying ? 'Ouvindo...' : 'Ouvir Fala'}</span>
                </button>

                {/* Voice Recorder button (for user speech practice) */}
                <div className="flex items-center gap-1.5">
                  {isRecording ? (
                    <button
                      onClick={() => handleStopRecording(turn.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold flex items-center gap-1.5 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>Gravando (Parar)</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartRecording(turn.id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Mic className="w-3.5 h-3.5 text-red-500" />
                      <span>{hasUserAudio ? 'Regravar Voz' : 'Gravar Minha Voz'}</span>
                    </button>
                  )}

                  {hasUserAudio && (
                    <button
                      onClick={() => handlePlayUserAudio(turn.id)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isPlayingUserAudio ? 'Tocando...' : 'Minha Gravação'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
