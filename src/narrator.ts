import {
  PERSONAS,
  PERSONA_IDS,
  getTotalPhraseCount,
  type NarratorEvent,
  type PersonaId,
  type PersonaProfile,
} from './phrases';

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
  /** Enable voice output (default: true) */
  voiceEnabled?: boolean;
  /** Allow adult/swear humor like "shit", "bullshit", "damn" (default: true) */
  allowVulgarity?: boolean;
  /** Lock to a specific persona or omit to randomly pick one of the 6 male personas */
  persona?: PersonaId;
  /**
   * Optional async synthesizer (e.g. PC Neural Voice Server via Firestore)
   * returning a playable audio URL or base64 data URL (`data:audio/mpeg;base64,...`).
   * Falls back to browser male SpeechSynthesis if it returns null.
   */
  customSynthesizer?: (text: string, persona: PersonaProfile) => Promise<string | null>;
  /** Called whenever a new line is generated (includes active persona info for TV subtitles!) */
  onSubtitle?: (line: string, persona: PersonaProfile) => void;
  /** Called when speech starts/ends (great for ducking background music!) */
  onSpeakingChange?: (speaking: boolean) => void;
}

const FEMALE_VOICE_HINTS =
  /\b(female|samantha|victoria|karen|zira|aria|jenny|sara|hazel|susan|heera|kate|moira|tessa|fiona|veena|ava|allison|serena|martha|claire|linda|catherine|sonia|libby|natasha|freya|emily|eva|katja|hedda)\b/i;

const MALE_VOICE_HINTS =
  /\b(male|andrew|brian|guy|christopher|ryan|william|david|mark|alex|daniel|arthur|oliver|george|stefan|conrad|james|eric|roger|steffan|thomas|liam|mitchell|wayne|sean)\b/i;

export class PartyNarrator {
  private shuffleBags = new Map<string, string[]>();
  private slowCounts = new Map<string, number>();
  private muted = false;
  private allowVulgarity = true;
  private speaking = false;
  private currentPersona: PersonaProfile;
  private voices: SpeechSynthesisVoice[] = [];
  private activeAudio: HTMLAudioElement | null = null;
  private queue: Array<{ text: string; persona: PersonaProfile }> = [];
  private processingQueue = false;
  private options: Required<Pick<NarratorOptions, 'voiceEnabled'>> &
    Pick<NarratorOptions, 'customSynthesizer' | 'onSubtitle' | 'onSpeakingChange'>;

  constructor(options: NarratorOptions = {}) {
    this.options = {
      voiceEnabled: options.voiceEnabled ?? true,
      customSynthesizer: options.customSynthesizer,
      onSubtitle: options.onSubtitle,
      onSpeakingChange: options.onSpeakingChange,
    };
    this.allowVulgarity = options.allowVulgarity ?? true;
    const chosenId =
      options.persona || PERSONA_IDS[Math.floor(Math.random() * PERSONA_IDS.length)];
    this.currentPersona = PERSONAS[chosenId];
    this.initVoices();
  }

  private initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const load = () => {
      this.voices = window.speechSynthesis.getVoices();
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  public getPersona(): PersonaProfile {
    return this.currentPersona;
  }

  public randomizePersona(excludeCurrent = true): PersonaProfile {
    const pool = excludeCurrent
      ? PERSONA_IDS.filter((id) => id !== this.currentPersona.id)
      : PERSONA_IDS;
    const nextId = pool[Math.floor(Math.random() * pool.length)];
    this.currentPersona = PERSONAS[nextId];
    return this.currentPersona;
  }

  public setPersona(id: PersonaId): PersonaProfile {
    this.currentPersona = PERSONAS[id];
    return this.currentPersona;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) this.stop();
  }

  public setAllowVulgarity(allow: boolean) {
    this.allowVulgarity = allow;
  }

  public isSpeaking(): boolean {
    return this.speaking || this.processingQueue || this.queue.length > 0;
  }

  public stop() {
    this.queue = [];
    if (this.activeAudio) {
      this.activeAudio.pause();
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.speaking = false;
    this.processingQueue = false;
    this.options.onSpeakingChange?.(false);
  }

  public getPhraseCapacity(): number {
    return getTotalPhraseCount();
  }

  public nudgeSlowPlayer(playerName: string): string {
    const prev = this.slowCounts.get(playerName) || 0;
    this.slowCounts.set(playerName, prev + 1);
    const event: NarratorEvent = prev >= 1 ? 'slow_player_repeat' : 'slow_player';
    return this.say(event, { player: playerName });
  }

  public say(
    event: NarratorEvent,
    vars: NarratorVars = {},
    interrupt = false
  ): string {
    const line = this.drawFromShuffleBag(this.currentPersona, event, vars);
    if (!line) return '';
    this.options.onSubtitle?.(line, this.currentPersona);
    if (this.options.voiceEnabled && !this.muted) {
      this.enqueueSpeak(line, this.currentPersona, interrupt);
    }
    return line;
  }

  private sanitizeIfClean(text: string): string {
    if (this.allowVulgarity) return text;
    return text
      .replace(/\bshitting the bed\b/gi, 'completely fumbling it')
      .replace(/\bhorse shit\b/gi, 'baloney')
      .replace(/\bshitshow\b/gi, 'disaster')
      .replace(/\bbullshit\b/gi, 'nonsense')
      .replace(/\bbloody hell\b/gi, 'crikey')
      .replace(/\bbloody\b/gi, 'total')
      .replace(/\bshit\b/gi, 'nonsense')
      .replace(/\bdamn\b/gi, 'darn')
      .replace(/\bhell\b/gi, 'heck')
      .replace(/\bass\b/gi, 'butt');
  }

  private fillTemplate(template: string, vars: NarratorVars): string {
    return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
      const val = vars[key as keyof NarratorVars];
      return val !== undefined && val !== null ? String(val) : '';
    });
  }

  private drawFromShuffleBag(
    persona: PersonaProfile,
    event: NarratorEvent,
    vars: NarratorVars
  ): string {
    const key = `${persona.id}:${event}`;
    let bag = this.shuffleBags.get(key);
    if (!bag || bag.length === 0) {
      const source = persona.lines[event] || [];
      bag = [...source];
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      this.shuffleBags.set(key, bag);
    }
    const raw = bag.pop() || '';
    return this.sanitizeIfClean(this.fillTemplate(raw, vars).replace(/\s+/g, ' ').trim());
  }

  private enqueueSpeak(text: string, persona: PersonaProfile, interrupt: boolean) {
    if (typeof window === 'undefined') return;
    if (interrupt) {
      this.queue = [];
      if (this.activeAudio) {
        this.activeAudio.pause();
        this.activeAudio = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    this.queue.push({ text, persona });
    this.drainQueue();
  }

  private async drainQueue() {
    if (this.processingQueue) return;
    this.processingQueue = true;

    while (this.queue.length > 0 && !this.muted) {
      const next = this.queue.shift();
      if (!next) break;
      this.speaking = true;
      this.options.onSpeakingChange?.(true);

      let playedCustom = false;
      if (this.options.customSynthesizer) {
        try {
          const audioUrl = await this.options.customSynthesizer(next.text, next.persona);
          if (audioUrl && !this.muted) {
            await new Promise<void>((resolve) => {
              const el = new Audio(audioUrl);
              el.volume = 1.0;
              this.activeAudio = el;
              const finish = () => {
                if (this.activeAudio === el) this.activeAudio = null;
                resolve();
              };
              el.onended = finish;
              el.onerror = finish;
              el.play().catch(finish);
            });
            playedCustom = true;
          }
        } catch {
          playedCustom = false;
        }
      }

      if (!playedCustom && !this.muted) {
        await this.speakBrowserFallbackAsync(next.text, next.persona);
      }
    }

    this.speaking = false;
    this.processingQueue = false;
    this.options.onSpeakingChange?.(false);
  }

  private pickMaleVoice(persona: PersonaProfile): SpeechSynthesisVoice | null {
    if (!this.voices.length && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices();
    }
    if (!this.voices.length) return null;

    const nonFemale = this.voices.filter((v) => !FEMALE_VOICE_HINTS.test(v.name));
    const malePool = nonFemale.filter((v) => MALE_VOICE_HINTS.test(v.name));
    const candidates =
      malePool.length > 0 ? malePool : nonFemale.length > 0 ? nonFemale : this.voices;

    for (const hint of persona.voiceHints) {
      const hit = candidates.find((v) => hint.test(v.name));
      if (hit) return hit;
    }

    for (const lang of persona.preferredLangs) {
      const byLang = candidates.find((v) =>
        v.lang.toLowerCase().startsWith(lang.toLowerCase())
      );
      if (byLang) return byLang;
    }

    const enMale = candidates.find((v) => v.lang.toLowerCase().startsWith('en'));
    return enMale || candidates[0];
  }

  private speakBrowserFallbackAsync(text: string, persona: PersonaProfile): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        const voice = this.pickMaleVoice(persona);
        if (voice) utter.voice = voice;
        utter.rate = persona.rate;
        utter.pitch = persona.pitch;
        utter.volume = 1.0;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
      } catch {
        resolve();
      }
    });
  }
}

export {
  PERSONAS,
  PERSONA_IDS,
  getTotalPhraseCount,
  type NarratorEvent,
  type PersonaId,
  type PersonaProfile,
} from './phrases';
