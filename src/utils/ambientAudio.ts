// Gentle, offline Web Audio API romantic music-box / soft pad player (OFF by default)

class RomanticAmbientAudio {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Soft Cmaj7 -> Am7 -> Fmaj7 -> G6 arpeggio frequencies (Hz)
  private readonly notes = [
    261.63, 329.63, 392.0, 493.88,
    220.0, 261.63, 329.63, 392.0,
    174.61, 220.0, 261.63, 329.63,
    196.0, 246.94, 293.66, 329.63,
  ];

  private playTone(freq: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.5);
  }

  public start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.playTone(this.notes[this.step % this.notes.length]);
    this.step += 1;

    this.timer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playTone(this.notes[this.step % this.notes.length]);
      this.step += 1;
    }, 680);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const ambientAudio = new RomanticAmbientAudio();
