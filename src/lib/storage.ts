import { UserProfile, Category, Phrase, Dialogue } from '../types';
import { INITIAL_CATEGORIES, INITIAL_PHRASES, INITIAL_DIALOGUES } from '../data/mockData';

const STORAGE_KEYS = {
  USER_PROFILE: 'idb_user_profile_v1',
  CATEGORIES: 'idb_categories_v1',
  PHRASES: 'idb_phrases_v1',
  DIALOGUES: 'idb_dialogues_v1',
  GEMINI_KEY: 'idb_gemini_key_v1',
  SUPABASE_CONFIG: 'idb_supabase_config_v1',
};

export const DEFAULT_USER: UserProfile = {
  id: 'user_123',
  name: 'Viajante de Bolso',
  email: 'viajante@inglesdebolso.com',
  isPremium: false,
  subscriptionPlan: 'free',
  xp: 120,
  streakDays: 3,
  level: 'Viajante Iniciante',
  favorites: {
    phrases: ['aero-1', 'hotel-2', 'rest-1'],
    dialogues: ['diag-aeroporto'],
    categories: ['aeroporto']
  },
  downloadedCategories: ['aeroporto', 'conversacao'],
  completedExercisesCount: 8,
  lastStudyDate: new Date().toISOString().split('T')[0]
};

export const storageService = {
  getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_USER;
  },

  saveProfile(profile: UserProfile): void {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  getCategories(): Category[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CATEGORIES;
  },

  saveCategories(categories: Category[]): void {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  },

  getPhrases(): Phrase[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PHRASES);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_PHRASES;
  },

  savePhrases(phrases: Phrase[]): void {
    localStorage.setItem(STORAGE_KEYS.PHRASES, JSON.stringify(phrases));
  },

  getDialogues(): Dialogue[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DIALOGUES);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_DIALOGUES;
  },

  saveDialogues(dialogues: Dialogue[]): void {
    localStorage.setItem(STORAGE_KEYS.DIALOGUES, JSON.stringify(dialogues));
  },

  getGeminiApiKey(): string {
    return localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || '';
  },

  saveGeminiApiKey(key: string): void {
    localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, key);
  }
};
