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
  private voiceActive = false;
  private sfxPool = new Map<SfxKind, HTMLAudioElement>();
  private lastSfxAt = 0;

  private updateBgmGain(): void {
    if (!this.bgmAudio) return;
    const duckFactor = this.voiceActive ? 0.45 : 1;
    this.bgmAudio.volume = Math.max(0, Math.min(1, (this.bgmVolumePercent / 100) * 0.55 * duckFactor));
  }

  syncBgm(url: string, shouldPlay: boolean, volumePercent: number): void {
    this.bgmVolumePercent = volumePercent;
    if (!shouldPlay) {
      this.pauseBgm();
      return;
    }
    if (this.bgmAudio && this.bgmUrl === url) {
      this.updateBgmGain();
      if (this.bgmAudio.paused) {
        void this.bgmAudio.play().catch(() => {});
      }
      return;
    }
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio = null;
    }
    const audio = new Audio(url);
    audio.loop = true;
    audio.preload = "auto";
    this.bgmAudio = audio;
    this.bgmUrl = url;
    this.updateBgmGain();
    void audio.play().catch(() => {});
  }

  pauseBgm(): void {
    if (this.bgmAudio && !this.bgmAudio.paused) {
      this.bgmAudio.pause();
    }
  }

  playSfx(kind: SfxKind, enabled: boolean, volumePercent: number): void {
    if (!enabled) return;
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
    void audio.play().catch(() => {});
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
    void audio.play().catch(() => {
      this.voiceActive = false;
      this.updateBgmGain();
    });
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
