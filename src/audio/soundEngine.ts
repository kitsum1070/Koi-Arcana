export type SfxKind =
  | "decision"
  | "notice"
  | "page"
  | "notify"
  | "touch_soft"
  | "touch_sparkle"
  | "touch_poke"
  | "touch_shock"
  | "card_flip"
  | "card_paper";

class SoundEngine {
  private activeVoice: HTMLAudioElement | null = null;
  private bgmAudio: HTMLAudioElement | null = null;
  private bgmUrl: string | null = null;
  private bgmVolumePercent = 35;
  private bgmShouldPlay = false;
  private bgmUnlockCleanup: (() => void) | null = null;
  private bgmOnEnded: (() => void) | null = null;
  private voiceActive = false;
  private sfxPool = new Map<SfxKind, HTMLAudioElement>();
  private lastSfxAt = 0;

  private updateBgmGain(): void {
    if (!this.bgmAudio) return;
    const duckFactor = this.voiceActive ? 0.45 : 1;
    this.bgmAudio.volume = Math.max(0, Math.min(1, (this.bgmVolumePercent / 100) * 0.55 * duckFactor));
  }

  private clearBgmUnlock(): void {
    if (this.bgmUnlockCleanup) {
      this.bgmUnlockCleanup();
      this.bgmUnlockCleanup = null;
    }
  }

  private armBgmUnlock(): void {
    if (this.bgmUnlockCleanup || typeof window === "undefined") return;
    const onGesture = () => {
      this.tryResumeBgm();
    };
    window.addEventListener("click", onGesture);
    window.addEventListener("keydown", onGesture);
    this.bgmUnlockCleanup = () => {
      window.removeEventListener("click", onGesture);
      window.removeEventListener("keydown", onGesture);
    };
  }

  private attemptBgmPlay(audio: HTMLAudioElement): void {
    let result: unknown;
    try {
      result = audio.play();
    } catch {
      if (this.bgmShouldPlay && this.bgmAudio === audio && audio.paused) {
        this.armBgmUnlock();
      }
      return;
    }
    void Promise.resolve(result)
      .then(() => {
        if (this.bgmAudio === audio) {
          this.clearBgmUnlock();
        }
      })
      .catch(() => {
        if (this.bgmShouldPlay && this.bgmAudio === audio && audio.paused) {
          this.armBgmUnlock();
        }
      });
  }

  private tryResumeBgm(): void {
    if (!this.bgmShouldPlay || !this.bgmAudio || !this.bgmAudio.paused) return;
    if (typeof document !== "undefined" && document.hidden) return;
    this.attemptBgmPlay(this.bgmAudio);
  }

  syncBgm(url: string, shouldPlay: boolean, volumePercent: number, onEnded?: () => void): void {
    this.bgmVolumePercent = volumePercent;
    this.bgmShouldPlay = shouldPlay;
    this.bgmOnEnded = onEnded ?? null;
    if (!shouldPlay) {
      this.pauseBgm();
      return;
    }
    if (typeof Audio === "undefined") return;
    if (this.bgmAudio && this.bgmUrl === url) {
      const current = this.bgmAudio;
      current.loop = !onEnded;
      current.onended = onEnded
        ? () => {
            if (this.bgmAudio === current) this.bgmOnEnded?.();
          }
        : null;
      this.updateBgmGain();
      if (current.paused) {
        this.attemptBgmPlay(current);
      }
      return;
    }
    if (this.bgmAudio) {
      this.bgmAudio.onended = null;
      this.bgmAudio.pause();
      this.bgmAudio = null;
    }
    const audio = new Audio(url);
    audio.loop = !onEnded;
    audio.preload = "auto";
    audio.onended = onEnded
      ? () => {
          if (this.bgmAudio === audio) this.bgmOnEnded?.();
        }
      : null;
    this.bgmAudio = audio;
    this.bgmUrl = url;
    this.updateBgmGain();
    this.attemptBgmPlay(audio);
  }

  pauseBgm(): void {
    this.clearBgmUnlock();
    if (this.bgmAudio && !this.bgmAudio.paused) {
      this.bgmAudio.pause();
    }
  }

  playSfx(kind: SfxKind, enabled: boolean, volumePercent: number): void {
    if (!enabled) return;
    this.tryResumeBgm();
    if (typeof Audio === "undefined") return;
    const now = Date.now();
    if (now - this.lastSfxAt < 90) return;
    this.lastSfxAt = now;

    const fileKey = kind === "card_flip" || kind === "page" ? "page_turn" : kind;
    let audio = this.sfxPool.get(kind);
    if (!audio) {
      audio = new Audio(`/assets/audio/sfx/${fileKey}.flac`);
      audio.preload = "auto";
      this.sfxPool.set(kind, audio);
    }
    audio.volume = Math.max(0, Math.min(1, (volumePercent / 100) * 0.55));
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore reset errors before metadata loads.
    }
    void Promise.resolve(audio.play()).catch(() => {});
  }

  playVoice(
    url: string | null | undefined,
    enabled: boolean,
    volumePercent: number,
    force = false,
    onEnded?: () => void
  ): void {
    if (!url) return;
    if (!enabled && !force) return;
    if (enabled) this.tryResumeBgm();
    if (typeof Audio === "undefined") return;
    this.stopVoice();
    const audio = new Audio(url);
    audio.volume = Math.max(0, Math.min(1, volumePercent / 100));
    let notified = false;
    const fireEnded = () => {
      if (notified) return;
      notified = true;
      audio.onended = null;
      audio.onerror = null;
      if (this.activeVoice === audio) {
        this.activeVoice = null;
      }
      this.voiceActive = false;
      this.updateBgmGain();
      onEnded?.();
    };
    audio.onended = fireEnded;
    audio.onerror = fireEnded;
    this.activeVoice = audio;
    this.voiceActive = true;
    this.updateBgmGain();
    void Promise.resolve(audio.play()).catch(() => {
      this.voiceActive = false;
      this.updateBgmGain();
    });
  }

  voiceRemainingMs(): number {
    const voice = this.activeVoice;
    if (!voice || voice.paused || voice.ended || !Number.isFinite(voice.duration)) return 0;
    return Math.max(0, (voice.duration - voice.currentTime) * 1000);
  }

  stopVoice(): void {
    if (this.activeVoice) {
      this.activeVoice.onended = null;
      this.activeVoice.onerror = null;
      this.activeVoice.pause();
      this.activeVoice = null;
    }
    this.voiceActive = false;
    this.updateBgmGain();
  }
}

export const soundEngine = new SoundEngine();
