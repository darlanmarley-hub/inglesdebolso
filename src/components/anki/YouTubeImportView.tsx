import React, { useState } from 'react';
import { Youtube, Sparkles, Play, Loader2, CheckCircle2, KeyRound } from 'lucide-react';
import { AnkiCard, AnkiDeck } from '../../types';
import {
  fetchYouTubeVideoInfo,
  generateCardsFromYouTube,
  YouTubeVideoInfo,
} from '../../lib/youtube';
import { storageService } from '../../lib/storage';

interface YouTubeImportViewProps {
  existingCards: AnkiCard[];
  onDeckCreated: (deck: AnkiDeck, cards: AnkiCard[]) => void;
  onStartDeck: (deckId: string) => void;
}

export const YouTubeImportView: React.FC<YouTubeImportViewProps> = ({
  existingCards,
  onDeckCreated,
  onStartDeck,
}) => {
  const [urlInput, setUrlInput] = useState<string>('');
  const [transcriptInput, setTranscriptInput] = useState<string>('');
  const [videoInfo, setVideoInfo] = useState<YouTubeVideoInfo | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [createdResult, setCreatedResult] = useState<{
    deck: AnkiDeck;
    count: number;
    usedAI: boolean;
  } | null>(null);

  const [showApiKey, setShowApiKey] = useState<boolean>(false);
  const [apiKey, setApiKey] = useState<string>(() =>
    storageService.getGeminiApiKey()
  );

  const handleFetchVideo = async (rawUrl?: string) => {
    const target = (rawUrl ?? urlInput).trim();
    if (!target) return;

    setErrorMsg('');
    setCreatedResult(null);
    setIsLoadingVideo(true);
    try {
      const info = await fetchYouTubeVideoInfo(target);
      setVideoInfo(info);
      if (info.autoTranscript && !transcriptInput.trim()) {
        setTranscriptInput(info.autoTranscript);
      }
    } catch (err: any) {
      setVideoInfo(null);
      setErrorMsg(err?.message || 'Não foi possível ler este link do YouTube.');
    } finally {
      setIsLoadingVideo(false);
    }
  };

  const handleCreateDeck = async () => {
    setErrorMsg('');
    setIsGenerating(true);

    try {
      let info = videoInfo;
      if (!info) {
        info = await fetchYouTubeVideoInfo(urlInput);
        setVideoInfo(info);
      }

      const result = await generateCardsFromYouTube({
        video: info,
        transcript: transcriptInput,
        existingCards,
      });

      if (result.cards.length === 0) {
        setErrorMsg('Não foi possível gerar frases para este vídeo. Tente colar a transcrição.');
        return;
      }

      onDeckCreated(result.deck, result.cards);
      setCreatedResult({
        deck: result.deck,
        count: result.cards.length,
        usedAI: result.usedAI,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Erro ao criar frases do vídeo.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveApiKey = (val: string) => {
    setApiKey(val);
    storageService.saveGeminiApiKey(val.trim());
  };

  return (
    <div className="max-w-xl mx-auto px-3 sm:px-6 py-6 space-y-4 animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Youtube className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Criar Frases de Vídeo do YouTube
              </h2>
              <p className="text-sm sm:text-xs text-slate-500">
                Cole um vídeo em inglês para gerar um baralho de revisão no Anki.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowApiKey((v) => !v)}
            title="Configurar chave Gemini IA (opcional)"
            className={`p-2 rounded-xl border text-xs transition-colors ${
              apiKey.trim()
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
            }`}
          >
            <KeyRound className="w-4 h-4" />
          </button>
        </div>

        {/* Optional Gemini Key */}
        {showApiKey && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
            <label className="block text-[11px] font-bold text-slate-700">
              Chave Gemini API (opcional — melhora a extração com IA)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => handleSaveApiKey(e.target.value)}
              placeholder="Cole sua chave AIza... (salva apenas no seu navegador)"
              className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>
        )}

        {/* YouTube URL Input */}
        <div className="space-y-2">
          <label className="block text-sm sm:text-xs font-bold text-slate-700">
            Link do vídeo no YouTube
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (e.target.value.includes('youtu')) {
                  handleFetchVideo(e.target.value);
                }
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <button
              onClick={() => handleFetchVideo()}
              disabled={isLoadingVideo || !urlInput.trim()}
              className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-sm font-bold text-slate-700 transition-colors shrink-0"
            >
              {isLoadingVideo ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Carregar'}
            </button>
          </div>
        </div>

        {/* Video Preview */}
        {videoInfo && (
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-2.5 animate-fade-in">
            <img
              src={videoInfo.thumbnailUrl}
              alt={videoInfo.title}
              className="w-24 h-14 object-cover rounded-lg shrink-0 bg-slate-200"
            />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                {videoInfo.title}
              </p>
              {videoInfo.author && (
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {videoInfo.author}
                </p>
              )}
              {videoInfo.autoTranscript && (
                <p className="text-[11px] font-bold text-emerald-700 mt-1">
                  Legendas do vídeo capturadas automaticamente!
                </p>
              )}
            </div>
          </div>
        )}

        {/* Optional Transcript */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700">
            Transcrição / Legenda do vídeo <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            rows={4}
            value={transcriptInput}
            onChange={(e) => setTranscriptInput(e.target.value)}
            placeholder="Opcional: no YouTube clique em '...mais' → 'Mostrar transcrição', copie e cole aqui para extrair as frases exatas faladas no vídeo."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
          />
        </div>

        {errorMsg && (
          <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
            {errorMsg}
          </p>
        )}

        <button
          onClick={handleCreateDeck}
          disabled={isGenerating || !urlInput.trim()}
          className="w-full py-4 sm:py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-base sm:text-sm flex items-center justify-center gap-2 transition-colors"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Criando frases do vídeo...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Criar Frases deste Vídeo</span>
            </>
          )}
        </button>
      </div>

      {/* Success Card */}
      {createdResult && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Baralho criado com {createdResult.count} frases!
              </p>
              <p className="text-xs text-emerald-700">
                {createdResult.deck.name} • Já disponível na aba Baralhos com áudio e repetição espaçada.
              </p>
            </div>
          </div>
          <button
            onClick={() => onStartDeck(createdResult.deck.id)}
            className="shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Estudar Agora</span>
          </button>
        </div>
      )}
    </div>
  );
};
