import { VoicePreset } from '../types';

export interface VoiceOption {
  id: VoicePreset;
  label: string;
  shortLabel: string;
  gender: 'Feminina' | 'Masculina';
  accent: string;
}

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'female_us',
    label: 'Clara (Feminina • EUA)',
    shortLabel: 'Fem. EUA',
    gender: 'Feminina',
    accent: 'en-US',
  },
  {
    id: 'male_us',
    label: 'Lucas (Masculina • EUA)',
    shortLabel: 'Masc. EUA',
    gender: 'Masculina',
    accent: 'en-US',
  },
  {
    id: 'female_uk',
    label: 'Sofia (Feminina • UK)',
    shortLabel: 'Fem. UK',
    gender: 'Feminina',
    accent: 'en-GB',
  },
];

const VOICE_PRESET_KEY = 'idb_voice_preset_v1';

class SpeechManager {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private preset: VoicePreset = 'female_us';

  constructor() {
    try {
      const saved = localStorage.getItem(VOICE_PRESET_KEY) as VoicePreset | null;
      if (saved && ['female_us', 'male_us', 'female_uk'].includes(saved)) {
        this.preset = saved;
      }
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  public getPreset(): VoicePreset {
    return this.preset;
  }

  public setPreset(preset: VoicePreset) {
    this.preset = preset;
    try {
      localStorage.setItem(VOICE_PRESET_KEY, preset);
    } catch {
      // ignore
    }
  }

  private scoreVoice(v: SpeechSynthesisVoice, preset: VoicePreset): number {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    if (!lang.startsWith('en')) return -100;

    let score = 0;

    // Prefer high-clarity neural / natural / Google voices over robotic ones
    if (name.includes('natural') || name.includes('online')) score += 50;
    if (name.includes('google')) score += 45;
    if (name.includes('enhanced') || name.includes('premium')) score += 35;
    if (name.includes('espeak')) score -= 50;

    const isFemaleName =
      /aria|jenny|michelle|ana|zira|samantha|ava|karen|sonia|libby|maisie|hazel|kate|serena|susan|victoria|female|woman/.test(
        name
      );
    const isMaleName =
      /guy|christopher|eric|steffan|andrew|brian|daniel|alex|mark|david|ryan|thomas|george|male|man/.test(
        name
      );

    if (preset === 'female_us') {
      if (lang.includes('us')) score += 30;
      if (isFemaleName) score += 40;
      if (isMaleName) score -= 25;
      if (name.includes('aria') || name.includes('jenny') || name.includes('google us')) {
        score += 20;
      }
    } else if (preset === 'male_us') {
      if (lang.includes('us')) score += 25;
      if (isMaleName) score += 45;
      if (isFemaleName) score -= 25;
      if (name.includes('guy') || name.includes('andrew') || name.includes('christopher') || name.includes('daniel')) {
        score += 20;
      }
    } else if (preset === 'female_uk') {
      if (lang.includes('gb') || lang.includes('uk')) score += 35;
      if (isFemaleName) score += 40;
      if (isMaleName) score -= 25;
      if (name.includes('sonia') || name.includes('libby') || name.includes('google uk english female')) {
        score += 25;
      }
    }

    return score;
  }

  private pickBestVoice(preset: VoicePreset): SpeechSynthesisVoice | null {
    if (this.voices.length === 0 && this.synth) {
      this.voices = this.synth.getVoices();
    }
    const englishVoices = this.voices.filter((v) =>
      v.lang.toLowerCase().startsWith('en')
    );
    if (englishVoices.length === 0) return null;

    const sorted = [...englishVoices].sort(
      (a, b) => this.scoreVoice(b, preset) - this.scoreVoice(a, preset)
    );
    return sorted[0] || englishVoices[0];
  }

  public speak(text: string, rate: number = 1.0, onEnd?: () => void) {
    if (!this.synth) {
      alert('Síntese de voz não é suportada neste navegador.');
      return;
    }

    this.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const chosenVoice = this.pickBestVoice(this.preset);

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = this.preset === 'female_uk' ? 'en-GB' : 'en-US';
    }

    // 0.94 on normal gives noticeably clearer diction without feeling slow
    utterance.rate = rate === 1.0 ? 0.94 : rate;

    // Slight pitch adjustment if browser only has a single fallback voice
    if (this.preset === 'male_us' && chosenVoice && !/guy|christopher|eric|steffan|andrew|brian|daniel|alex|mark|david|ryan|thomas|george|male/i.test(chosenVoice.name)) {
      utterance.pitch = 0.85;
    } else {
      utterance.pitch = 1.0;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = () => onEnd();
    }

    this.synth.speak(utterance);
  }

  public cancel() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }
}

export const speechService = new SpeechManager();
