class SpeechManager {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;

  constructor() {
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
    const voices = this.synth.getVoices();
    // Prefer US English, then GB English, then any English
    const enUS = voices.find(v => v.lang === 'en-US' || v.lang === 'en_US');
    const enGB = voices.find(v => v.lang === 'en-GB' || v.lang === 'en_GB');
    const anyEn = voices.find(v => v.lang.startsWith('en'));

    this.voice = enUS || enGB || anyEn || null;
  }

  public speak(text: string, rate: number = 1.0, onEnd?: () => void) {
    if (!this.synth) {
      alert('Síntese de voz não é suportada neste navegador.');
      return;
    }

    this.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (this.voice) {
      utterance.voice = this.voice;
    }
    utterance.lang = 'en-US';
    utterance.rate = rate; // 1.0 = Normal, 0.6 = Slow
    utterance.pitch = 1.0;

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
