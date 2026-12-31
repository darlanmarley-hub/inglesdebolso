import { AnkiCard, AnkiDeck } from '../types';
import { storageService } from './storage';
import { generateNewCards } from './phraseGenerator';

const YT_DECKS_KEY = 'idb_youtube_decks_v1';
const YT_CARDS_KEY = 'idb_youtube_cards_v1';

export interface YouTubeVideoInfo {
  videoId: string;
  url: string;
  title: string;
  author?: string;
  thumbnailUrl: string;
  autoTranscript?: string;
}

export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Direct 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').split('/')[0];
      return id && id.length >= 11 ? id.slice(0, 11) : null;
    }
    if (url.hostname.includes('youtube.com')) {
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.replace('/shorts/', '').split('/')[0];
        return id && id.length >= 11 ? id.slice(0, 11) : null;
      }
      const v = url.searchParams.get('v');
      if (v && v.length >= 11) return v.slice(0, 11);
    }
  } catch {
    // Fallback regex
    const match = trimmed.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  }

  return null;
}

export async function fetchYouTubeVideoInfo(urlOrId: string): Promise<YouTubeVideoInfo> {
  const videoId = extractYouTubeVideoId(urlOrId);
  if (!videoId) {
    throw new Error('Link do YouTube inválido. Cole um link como youtube.com/watch?v=... ou youtu.be/...');
  }

  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  let title = `Vídeo YouTube (${videoId})`;
  let author: string | undefined;
  let autoTranscript: string | undefined;

  // 1. Try local Vite backend endpoint first (fetches real title + English captions)
  try {
    const trRes = await fetch(`/api/youtube-transcript?v=${encodeURIComponent(videoId)}`);
    if (trRes.ok) {
      const trData = await trRes.json();
      if (trData?.title) title = trData.title;
      if (trData?.ok && trData?.transcript) {
        autoTranscript = trData.transcript;
      }
    }
  } catch {
    // ignore if running static build without dev middleware
  }

  // 2. Fetch oEmbed metadata for author / fallback title
  try {
    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(canonicalUrl)}`);
    if (res.ok) {
      const data = await res.json();
      if (data?.title && title.startsWith('Vídeo YouTube')) {
        title = data.title;
      }
      if (data?.author_name) author = data.author_name;
    }
  } catch {
    // ignore
  }

  return {
    videoId,
    url: canonicalUrl,
    title,
    author,
    thumbnailUrl,
    autoTranscript,
  };
}

/**
 * Cleans a pasted YouTube transcript (removes timestamps like 0:12, 1:04:22)
 * and extracts clean English sentences.
 */
export function extractSentencesFromTranscript(rawText: string, maxSentences: number = 15): string[] {
  const cleaned = rawText
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ') // remove timestamps
    .replace(/\[.*?\]/g, ' ') // remove [Music], [Applause]
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return [];

  // Split by sentence endings or newlines if no punctuation
  let parts = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12 && s.length <= 140 && /[a-zA-Z]{3,}/.test(s));

  if (parts.length < 3) {
    // Auto-captions often lack punctuation; chunk by ~10-12 words
    const words = cleaned.split(' ').filter(Boolean);
    parts = [];
    for (let i = 0; i < words.length; i += 10) {
      const chunk = words.slice(i, i + 10).join(' ');
      if (chunk.length >= 12) parts.push(chunk);
    }
  }

  // Deduplicate and take top N
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const p of parts) {
    const key = p.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(p);
    }
    if (unique.length >= maxSentences) break;
  }

  return unique;
}

function detectCategoryFromTitle(title: string): string {
  const t = title.toLowerCase();
  if (/airport|flight|plane|boarding|immigration|travel|luggage/.test(t)) return 'aeroporto';
  if (/hotel|room|check-in|hostel|airbnb|resort/.test(t)) return 'hotel';
  if (/restaurant|food|coffee|cafe|order|menu|eat|cook|dinner|breakfast/.test(t)) return 'restaurante-cafe';
  if (/shop|store|buy|grocery|supermarket|mall|clothes|price/.test(t)) return 'compras-mercado';
  if (/work|office|meeting|job|interview|business|email/.test(t)) return 'trabalho-reunioes';
  if (/morning|routine|home|house|daily|day in my life|clean/.test(t)) return 'rotina-casa';
  if (/bus|train|subway|uber|taxi|drive|car|direction|city/.test(t)) return 'transporte-cidade';
  if (/health|doctor|pharmacy|hospital|sick|medicine/.test(t)) return 'saude-farmacia';
  if (/friend|talk|conversation|speak|small talk|english/.test(t)) return 'social-amigos';
  return 'all';
}

/**
 * Generates Anki cards from a YouTube video (using Gemini if API key is set,
 * or smart transcript/topic extraction otherwise).
 */
export async function generateCardsFromYouTube(params: {
  video: YouTubeVideoInfo;
  transcript?: string;
  existingCards: AnkiCard[];
}): Promise<{ deck: AnkiDeck; cards: AnkiCard[]; usedAI: boolean }> {
  const { video, transcript, existingCards } = params;
  const deckId = `yt-${video.videoId}`;
  const shortTitle =
    video.title.length > 36 ? `${video.title.slice(0, 34)}…` : video.title;

  const deck: AnkiDeck = {
    id: deckId,
    name: `YT: ${shortTitle}`,
    description: `Frases baseadas no vídeo "${video.title}"`,
    icon: '🎬',
  };

  const apiKey = storageService.getGeminiApiKey().trim();
  const cleanTranscript = (transcript || video.autoTranscript || '').trim();

  // 1. Try Gemini AI if user provided an API key
  if (apiKey) {
    try {
      const prompt = cleanTranscript
        ? `Você é um professor de inglês para brasileiros. A partir da transcrição abaixo do vídeo "${video.title}", extraia ou adapte 12 frases úteis e naturais em inglês (curtas/médias, boas para memorizar no Anki) com a tradução natural em português do Brasil.\n\nTranscrição:\n${cleanTranscript.slice(0, 5000)}\n\nResponda APENAS com um JSON válido no formato:\n[{"english":"...","portuguese":"..."}]`
        : `Você é um professor de inglês para brasileiros. Crie 12 frases úteis e naturais em inglês (curtas/médias, boas para memorizar no Anki) inspiradas no tema do vídeo do YouTube "${video.title}" (${video.url}), com a tradução natural em português do Brasil.\n\nResponda APENAS com um JSON válido no formato:\n[{"english":"...","portuguese":"..."}]`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const rawText: string =
          data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = rawText.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]) as Array<{
            english: string;
            portuguese: string;
          }>;
          const aiCards: AnkiCard[] = parsed
            .filter((item) => item.english && item.portuguese)
            .slice(0, 15)
            .map((item, idx) => ({
              id: `${deckId}-${Date.now()}-${idx}`,
              deckId,
              english: item.english.trim(),
              portuguese: item.portuguese.trim(),
              phonetic: '',
            }));

          if (aiCards.length > 0) {
            return { deck, cards: aiCards, usedAI: true };
          }
        }
      }
    } catch (e) {
      console.warn('Gemini fallback:', e);
    }
  }

  // 2. If user pasted transcript without Gemini key, extract sentences from transcript
  // and translate via free MyMemory API (with safe fallback)
  if (cleanTranscript) {
    const sentences = extractSentencesFromTranscript(cleanTranscript, 12);
    if (sentences.length > 0) {
      const translatedCards: AnkiCard[] = [];
      for (let i = 0; i < sentences.length; i++) {
        const en = sentences[i];
        let pt = 'Tradução indisponível offline (ouça e pratique a frase).';
        try {
          const res = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(en)}&langpair=en|pt-BR`
          );
          if (res.ok) {
            const data = await res.json();
            if (data?.responseData?.translatedText) {
              pt = data.responseData.translatedText;
            }
          }
        } catch {
          // ignore network error
        }
        translatedCards.push({
          id: `${deckId}-${Date.now()}-${i}`,
          deckId,
          english: en,
          portuguese: pt,
          phonetic: '',
        });
      }
      return { deck, cards: translatedCards, usedAI: false };
    }
  }

  // 3. Fallback: match video title keywords to our rich generator
  const matchedCat = detectCategoryFromTitle(video.title);
  const generated = generateNewCards(matchedCat, existingCards, 12).map(
    (c, idx) => ({
      ...c,
      id: `${deckId}-${Date.now()}-${idx}`,
      deckId,
    })
  );

  return { deck, cards: generated, usedAI: false };
}

export const youtubeStorage = {
  getDecks(): AnkiDeck[] {
    try {
      const raw = localStorage.getItem(YT_DECKS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error(e);
    }
    return [];
  },

  saveDecks(decks: AnkiDeck[]): void {
    localStorage.setItem(YT_DECKS_KEY, JSON.stringify(decks));
  },

  getCards(): AnkiCard[] {
    try {
      const raw = localStorage.getItem(YT_CARDS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error(e);
    }
    return [];
  },

  saveCards(cards: AnkiCard[]): void {
    localStorage.setItem(YT_CARDS_KEY, JSON.stringify(cards));
  },
};
