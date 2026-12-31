export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  phraseCount: number;
  downloaded?: boolean;
}

export interface Phrase {
  id: string;
  categoryId: string;
  english: string;
  portuguese: string;
  phonetic: string; // Phonetic guide tuned for Portuguese speakers
  isFavorite?: boolean;
  audioText?: string;
  tip?: string;
}

export interface DialogueTurn {
  id: string;
  speaker: string; // e.g. "Passageiro", "Atendente", "Garçom"
  speakerRole: 'user' | 'agent';
  english: string;
  portuguese: string;
  phonetic: string;
}

export interface Dialogue {
  id: string;
  categoryId: string;
  categoryName: string;
  title: string;
  description: string;
  icon: string;
  turns: DialogueTurn[];
}

export type ExerciseType = 'complete' | 'translation' | 'listen' | 'scramble';

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  promptPortuguese?: string;
  englishContext?: string;
  options?: string[];
  correctAnswer: string;
  scrambleWords?: string[];
  audioText?: string;
  phonetic?: string;
  explanation?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  isPremium: boolean;
  subscriptionPlan?: 'free' | 'monthly' | 'annual' | 'lifetime';
  xp: number;
  streakDays: number;
  level: string;
  favorites: {
    phrases: string[];
    dialogues: string[];
    categories: string[];
  };
  downloadedCategories: string[];
  completedExercisesCount: number;
  lastStudyDate?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  englishTranslation?: string;
  pronunciationTip?: string;
  suggestedPhrases?: string[];
}

// --- Anki SRS Types ---

export interface AnkiDeck {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface AnkiCard {
  id: string;
  deckId: string;
  english: string;
  portuguese: string;
  phonetic: string;
  tip?: string;
}

export type CardStatus = 'new' | 'learning' | 'review';
export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardSRSState {
  cardId: string;
  status: CardStatus;
  interval: number; // days
  easeFactor: number;
  reps: number;
  lapses: number;
  dueDate: string; // YYYY-MM-DD (local)
  dueTimestamp: number; // epoch ms
  lastReviewedAt?: number;
  firstStudiedDate?: string; // YYYY-MM-DD when card left 'new'
}

export interface DailyStudyLog {
  date: string; // YYYY-MM-DD
  cardsStudied: number;
  timeSeconds: number;
  againCount: number;
  hardCount: number;
  goodCount: number;
  easyCount: number;
}

export type VoicePreset = 'female_us' | 'male_us' | 'female_uk';

export interface AnkiSettings {
  newCardsPerDay: number;
  autoPlayAudio: boolean;
  reminderEnabled: boolean;
  reminderTime: string; // HH:mm
  lastReminderDate?: string;
  voicePreset?: VoicePreset;
}
