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
  private sfxPool = new Map<SfxKind, HTMLAudioElement>();
  private lastSfxAt = 0;

  playSfx(kind: SfxKind, enabled: boolean, volumePercent: number): void {
    if (!enabled) return;
    const now = Date.now();
    if (now - this.lastSfxAt < 90) return;
    this.lastSfxAt = now;

    const fileKey = kind === "card_flip" ? "page" : kind;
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
    void audio.play().catch(() => {});
  }

  playVoice(url: string | null | undefined, enabled: boolean, volumePercent: number, force = false): void {
    if (!url) return;
    if (!enabled && !force) return;
    this.stopVoice();
    const audio = new Audio(url);
    audio.volume = Math.max(0, Math.min(1, volumePercent / 100));
    this.activeVoice = audio;
    void audio.play().catch(() => {});
  }

  stopVoice(): void {
    if (this.activeVoice) {
      this.activeVoice.pause();
      this.activeVoice = null;
    }
  }
}

export const soundEngine = new SoundEngine();
