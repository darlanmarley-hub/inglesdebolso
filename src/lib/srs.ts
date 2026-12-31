import {
  AnkiCard,
  AnkiSettings,
  CardSRSState,
  DailyStudyLog,
  ReviewRating,
} from '../types';

const SRS_STORAGE_KEY = 'idb_anki_srs_v1';
const LOGS_STORAGE_KEY = 'idb_anki_logs_v1';
const SETTINGS_STORAGE_KEY = 'idb_anki_settings_v1';

export const DEFAULT_SETTINGS: AnkiSettings = {
  newCardsPerDay: 15,
  autoPlayAudio: true,
  reminderEnabled: false,
  reminderTime: '09:00',
};

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateString(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateString(dt);
}

export function formatIntervalPt(days: number): string {
  if (days <= 0) return '< 1 min';
  if (days === 1) return '1 dia';
  if (days < 30) return `${days} dias`;
  const months = Math.round(days / 30);
  return months === 1 ? '1 mês' : `${months} meses`;
}

export function createInitialCardState(cardId: string): CardSRSState {
  const today = getLocalDateString();
  return {
    cardId,
    status: 'new',
    interval: 0,
    easeFactor: 2.5,
    reps: 0,
    lapses: 0,
    dueDate: today,
    dueTimestamp: 0,
  };
}

/**
 * Computes the next SRS state for a card given a user rating.
 * - again ("Errei"): re-queues in current session (< 1 min) and keeps due today.
 * - hard ("Difícil"): reminds tomorrow (1 dia) and lowers ease factor.
 * - good ("Bom"): 1 dia -> 3 dias -> interval * easeFactor.
 * - easy ("Fácil"): 4 dias -> interval * easeFactor * 1.3.
 */
export function calculateNextSRS(
  prev: CardSRSState,
  rating: ReviewRating,
  nowMs: number = Date.now()
): CardSRSState {
  const today = getLocalDateString(new Date(nowMs));
  const firstStudiedDate = prev.firstStudiedDate || today;
  let { status, interval, easeFactor, reps, lapses } = prev;

  if (rating === 'again') {
    lapses += 1;
    status = 'learning';
    interval = 0;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    return {
      ...prev,
      status,
      interval,
      easeFactor,
      reps: reps + 1,
      lapses,
      dueDate: today,
      dueTimestamp: nowMs + 60 * 1000, // 1 min in current session
      lastReviewedAt: nowMs,
      firstStudiedDate,
    };
  }

  if (rating === 'hard') {
    // Always remind tomorrow (1 dia) when marked Hard so the user reviews it the next day
    interval = 1;
    status = 'review';
    easeFactor = Math.max(1.3, Number((easeFactor - 0.15).toFixed(2)));
    const nextDate = addDaysToDateString(today, interval);
    return {
      ...prev,
      status,
      interval,
      easeFactor,
      reps: reps + 1,
      lapses,
      dueDate: nextDate,
      dueTimestamp: new Date(`${nextDate}T00:00:00`).getTime(),
      lastReviewedAt: nowMs,
      firstStudiedDate,
    };
  }

  if (rating === 'good') {
    if (status === 'new' || status === 'learning' || interval === 0) {
      interval = 1;
    } else if (interval === 1) {
      interval = 3;
    } else {
      interval = Math.max(interval + 1, Math.round(interval * easeFactor));
    }
    status = 'review';
    const nextDate = addDaysToDateString(today, interval);
    return {
      ...prev,
      status,
      interval,
      easeFactor,
      reps: reps + 1,
      lapses,
      dueDate: nextDate,
      dueTimestamp: new Date(`${nextDate}T00:00:00`).getTime(),
      lastReviewedAt: nowMs,
      firstStudiedDate,
    };
  }

  // rating === 'easy'
  if (status === 'new' || status === 'learning' || interval === 0) {
    interval = 4;
  } else {
    interval = Math.max(interval + 2, Math.round(interval * easeFactor * 1.3));
  }
  status = 'review';
  easeFactor = Math.min(3.0, Number((easeFactor + 0.15).toFixed(2)));
  const nextDate = addDaysToDateString(today, interval);
  return {
    ...prev,
    status,
    interval,
    easeFactor,
    reps: reps + 1,
    lapses,
    dueDate: nextDate,
    dueTimestamp: new Date(`${nextDate}T00:00:00`).getTime(),
    lastReviewedAt: nowMs,
    firstStudiedDate,
  };
}

export function previewIntervals(state: CardSRSState): Record<ReviewRating, string> {
  return {
    again: '< 1 min',
    hard: formatIntervalPt(calculateNextSRS(state, 'hard').interval),
    good: formatIntervalPt(calculateNextSRS(state, 'good').interval),
    easy: formatIntervalPt(calculateNextSRS(state, 'easy').interval),
  };
}

export function isCardDueToday(state: CardSRSState, today: string = getLocalDateString()): boolean {
  if (state.status === 'new') return false;
  return state.dueDate <= today;
}

export interface DeckCounts {
  newCount: number;
  learningCount: number;
  reviewCount: number;
  totalDue: number;
}

export function getDeckCounts(
  deckId: string,
  cards: AnkiCard[],
  srsMap: Record<string, CardSRSState>,
  newCardsPerDay: number,
  today: string = getLocalDateString()
): DeckCounts {
  const deckCards = deckId === 'all' ? cards : cards.filter((c) => c.deckId === deckId);

  let rawNew = 0;
  let learningCount = 0;
  let reviewCount = 0;
  let newStudiedTodayInDeck = 0;

  for (const card of deckCards) {
    const state = srsMap[card.id];
    if (!state || state.status === 'new') {
      rawNew += 1;
    } else {
      const studiedNewToday =
        state.firstStudiedDate === today ||
        (Boolean(state.lastReviewedAt) &&
          getLocalDateString(new Date(state.lastReviewedAt!)) === today &&
          state.reps === 1);
      if (studiedNewToday) {
        newStudiedTodayInDeck += 1;
      }
      if (state.dueDate <= today) {
        if (state.status === 'learning') {
          learningCount += 1;
        } else {
          reviewCount += 1;
        }
      }
    }
  }

  const remainingNewQuota = Math.max(0, newCardsPerDay - newStudiedTodayInDeck);
  const newCount = Math.min(rawNew, remainingNewQuota);

  return {
    newCount,
    learningCount,
    reviewCount,
    totalDue: newCount + learningCount + reviewCount,
  };
}

export function buildStudyQueue(
  deckId: string,
  cards: AnkiCard[],
  srsMap: Record<string, CardSRSState>,
  newCardsPerDay: number,
  today: string = getLocalDateString()
): AnkiCard[] {
  const deckCards = deckId === 'all' ? cards : cards.filter((c) => c.deckId === deckId);

  const learningCards: AnkiCard[] = [];
  const reviewCards: AnkiCard[] = [];
  const newCards: AnkiCard[] = [];
  let newStudiedToday = 0;

  for (const card of deckCards) {
    const state = srsMap[card.id];
    if (!state || state.status === 'new') {
      newCards.push(card);
    } else {
      const studiedNewToday =
        state.firstStudiedDate === today ||
        (Boolean(state.lastReviewedAt) &&
          getLocalDateString(new Date(state.lastReviewedAt!)) === today &&
          state.reps === 1);
      if (studiedNewToday) {
        newStudiedToday += 1;
      }
      if (state.dueDate <= today) {
        if (state.status === 'learning') {
          learningCards.push(card);
        } else {
          reviewCards.push(card);
        }
      }
    }
  }

  // Shuffle new cards when studying all decks (or within a deck) so situations are mixed
  const shuffledNew = [...newCards];
  for (let i = shuffledNew.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledNew[i], shuffledNew[j]] = [shuffledNew[j], shuffledNew[i]];
  }

  const allowedNew = shuffledNew.slice(0, Math.max(0, newCardsPerDay - newStudiedToday));

  // Anki order: learning first, then due reviews, then new cards
  return [...learningCards, ...reviewCards, ...allowedNew];
}

export const srsStorage = {
  getSRSMap(): Record<string, CardSRSState> {
    try {
      const raw = localStorage.getItem(SRS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error(e);
    }
    return {};
  },

  saveSRSMap(map: Record<string, CardSRSState>): void {
    localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(map));
  },

  resetDeckSRS(deckId: string, cards: AnkiCard[]): Record<string, CardSRSState> {
    const map = this.getSRSMap();
    const updated = { ...map };
    for (const c of cards) {
      if (c.deckId === deckId) {
        delete updated[c.id];
      }
    }
    this.saveSRSMap(updated);
    return updated;
  },

  getLogs(): Record<string, DailyStudyLog> {
    try {
      const raw = localStorage.getItem(LOGS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error(e);
    }
    return {};
  },

  recordStudy(rating: ReviewRating, elapsedSeconds: number): Record<string, DailyStudyLog> {
    const logs = this.getLogs();
    const today = getLocalDateString();
    const existing: DailyStudyLog = logs[today] || {
      date: today,
      cardsStudied: 0,
      timeSeconds: 0,
      againCount: 0,
      hardCount: 0,
      goodCount: 0,
      easyCount: 0,
    };

    const updatedToday: DailyStudyLog = {
      ...existing,
      cardsStudied: existing.cardsStudied + 1,
      timeSeconds: existing.timeSeconds + Math.max(1, Math.min(elapsedSeconds, 120)),
      againCount: existing.againCount + (rating === 'again' ? 1 : 0),
      hardCount: existing.hardCount + (rating === 'hard' ? 1 : 0),
      goodCount: existing.goodCount + (rating === 'good' ? 1 : 0),
      easyCount: existing.easyCount + (rating === 'easy' ? 1 : 0),
    };

    const nextLogs = { ...logs, [today]: updatedToday };
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(nextLogs));
    return nextLogs;
  },

  getSettings(): AnkiSettings {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_SETTINGS;
  },

  saveSettings(settings: AnkiSettings): void {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  },
};

export interface SavedStudySession {
  deckId: string;
  queueIds: string[];
  reviewedCount: number;
  date: string;
}

const ACTIVE_SESSION_KEY = 'idb_active_study_session_v1';

export const activeSessionStorage = {
  get(): SavedStudySession | null {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SavedStudySession;
      if (parsed.date !== getLocalDateString()) {
        localStorage.removeItem(ACTIVE_SESSION_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  save(session: SavedStudySession): void {
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  },

  clear(): void {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  },
};

export function calculateStreak(logs: Record<string, DailyStudyLog>): number {
  const today = getLocalDateString();
  let streak = 0;
  let cursor = today;

  // If user hasn't studied today yet, check starting from yesterday so streak isn't prematurely 0
  if (!logs[cursor] || logs[cursor].cardsStudied === 0) {
    cursor = addDaysToDateString(today, -1);
  }

  while (logs[cursor] && logs[cursor].cardsStudied > 0) {
    streak += 1;
    cursor = addDaysToDateString(cursor, -1);
  }

  return streak;
}
