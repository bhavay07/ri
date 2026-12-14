// Song player for "Choo Lo — The Local Train" with smooth fade-in and loop

class RomanticSongPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private isPlaying = false;
  private userManuallyMuted = false;
  private readonly trackSrc = "/audio/choo-lo.mp3";
  private readonly targetVolume = 0.55;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      const el = new Audio(this.trackSrc);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeIn(audio: HTMLAudioElement) {
    this.clearFade();
    audio.volume = 0.05;
    this.fadeTimer = window.setInterval(() => {
      if (!this.isPlaying) {
        this.clearFade();
        return;
      }
      const nextVol = Math.min(this.targetVolume, audio.volume + 0.05);
      audio.volume = nextVol;
      if (nextVol >= this.targetVolume) {
        this.clearFade();
      }
    }, 120);
  }

  public async start(fromAutoTrigger = false): Promise<boolean> {
    if (fromAutoTrigger && this.userManuallyMuted) {
      return false;
    }
    if (this.isPlaying) return true;

    const audio = this.ensureAudio();
    if (!audio) return false;

    try {
      this.isPlaying = true;
      await audio.play();
      this.fadeIn(audio);
      if (!fromAutoTrigger) {
        this.userManuallyMuted = false;
      }
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public stop(manual = false) {
    this.clearFade();
    this.isPlaying = false;
    if (manual) {
      this.userManuallyMuted = true;
    }
    if (this.audio) {
      this.audio.pause();
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop(true);
      return false;
    }
    this.userManuallyMuted = false;
    return this.start(false);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new RomanticSongPlayer();
