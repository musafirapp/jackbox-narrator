import { PHRASE_BANK, getTotalPhraseCount, type NarratorEvent } from './phrases';

export interface NarratorVars {
  player?: string;
  leader?: string;
  trailer?: string;
  winner?: string;
  author?: string;
  victim?: string;
  lie?: string;
  truth?: string;
  category?: string;
  round?: number;
  score?: number;
  playerCount?: number;
  victimCount?: number;
  truthCount?: number;
}

export interface NarratorOptions {
  /** Enable browser Web Speech API voice output (default: true) */
  voiceEnabled?: boolean;
  /** Speech rate 0.8 - 1.3 (default: 1.07 for upbeat game-show host) */
  rate?: number;
  /** Speech pitch 0.8 - 1.3 (default: 1.05) */
  pitch?: number;
  /** Called whenever a new line is generated (great for TV subtitles!) */
  onSubtitle?: (line: string) => void;
  /** Called when speech starts/ends (great for ducking background music!) */
  onSpeakingChange?: (speaking: boolean) => void;
}

export class PartyNarrator {
  private spokenHistory = new Set<string>();
  private slowCounts = new Map<string, number>();
  private muted = false;
  private options: Required<Pick<NarratorOptions, 'voiceEnabled' | 'rate' | 'pitch'>> &
    Pick<NarratorOptions, 'onSubtitle' | 'onSpeakingChange'>;
  private preferredVoice: SpeechSynthesisVoice | null = null;

  constructor(options: NarratorOptions = {}) {
    this.options = {
      voiceEnabled: options.voiceEnabled ?? true,
      rate: options.rate ?? 1.07,
      pitch: options.pitch ?? 1.05,
      onSubtitle: options.onSubtitle,
      onSpeakingChange: options.onSpeakingChange,
    };
    this.initVoice();
  }

  private initVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const en = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
      // Prefer expressive natural voices (Google US/UK, Microsoft Guy/Aria, Samantha/Daniel)
      this.preferredVoice =
        en.find((v) => /google us english|microsoft guy|microsoft aria|natural/i.test(v.name)) ||
        en.find((v) => /google uk|daniel|samantha|david|zira/i.test(v.name)) ||
        en[0] ||
        voices[0];
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) this.stop();
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.options.onSpeakingChange?.(false);
  }

  public getPhraseCapacity(): number {
    return getTotalPhraseCount();
  }

  /** Intelligently calls out a player who is lagging behind, escalating on repeat offenses */
  public nudgeSlowPlayer(playerName: string): string {
    const prev = this.slowCounts.get(playerName) || 0;
    this.slowCounts.set(playerName, prev + 1);
    const event: NarratorEvent = prev >= 1 ? 'slow_player_repeat' : 'slow_player';
    return this.say(event, { player: playerName });
  }

  /** Generate a fresh, non-repeating contextual line and speak it */
  public say(event: NarratorEvent, vars: NarratorVars = {}): string {
    const line = this.pickLine(event, vars);
    this.options.onSubtitle?.(line);
    if (this.options.voiceEnabled && !this.muted) {
      this.speak(line);
    }
    return line;
  }

  private fillTemplate(template: string, vars: NarratorVars): string {
    return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
      const val = vars[key as keyof NarratorVars];
      return val !== undefined && val !== null ? String(val) : '';
    });
  }

  private pickLine(event: NarratorEvent, vars: NarratorVars): string {
    const matrix = PHRASE_BANK[event];
    if (!matrix) return '';

    const hasCombo = Boolean(matrix.openers?.length && matrix.cores?.length && matrix.closers?.length);

    for (let attempt = 0; attempt < 25; attempt++) {
      let raw: string;
      // 40% chance signature one-liner, 60% chance combinatorial 3-part matrix
      if (!hasCombo || Math.random() < 0.4) {
        raw = matrix.singles[Math.floor(Math.random() * matrix.singles.length)];
      } else {
        const o = matrix.openers![Math.floor(Math.random() * matrix.openers!.length)];
        const c = matrix.cores![Math.floor(Math.random() * matrix.cores!.length)];
        const cl = matrix.closers![Math.floor(Math.random() * matrix.closers!.length)];
        raw = `${o} ${c} ${cl}`;
      }

      const filled = this.fillTemplate(raw, vars).replace(/\s+/g, ' ').trim();
      if (!this.spokenHistory.has(filled)) {
        this.spokenHistory.add(filled);
        if (this.spokenHistory.size > 400) {
          // Keep memory bounded while avoiding recent repeats
          const first = this.spokenHistory.values().next().value;
          if (first) this.spokenHistory.delete(first);
        }
        return filled;
      }
    }

    const fallback = matrix.singles[0] || '';
    return this.fillTemplate(fallback, vars).trim();
  }

  private speak(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      if (this.preferredVoice) utter.voice = this.preferredVoice;
      utter.rate = this.options.rate;
      utter.pitch = this.options.pitch;
      utter.volume = 1.0;
      utter.onstart = () => this.options.onSpeakingChange?.(true);
      utter.onend = () => this.options.onSpeakingChange?.(false);
      utter.onerror = () => this.options.onSpeakingChange?.(false);
      window.speechSynthesis.speak(utter);
    } catch {
      this.options.onSpeakingChange?.(false);
    }
  }
}

export { type NarratorEvent, getTotalPhraseCount } from './phrases';
