class LuxuryAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timer: number | null = null;
  private step = 0;

  // Warm romantic piano/harp chords (Am9 -> Fmaj7 -> Cmaj7 -> Em7)
  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 493.88],
    [174.61, 220.0, 261.63, 329.63],
    [261.63, 329.63, 392.0, 493.88],
    [164.81, 246.94, 293.66, 392.0],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private playTone(freq: number, delay = 0, duration = 2.6, gainPeak = 0.018) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playChord() {
    const chord = this.chords[this.step % this.chords.length];
    this.step += 1;
    chord.forEach((f, idx) => this.playTone(f, idx * 0.28, 2.8, 0.016));
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.isPlaying = false;
      if (this.timer !== null) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      return false;
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isPlaying = true;
    this.playChord();
    this.timer = window.setInterval(() => {
      if (this.isPlaying) this.playChord();
    }, 3200);
    return true;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export const luxuryAudio = new LuxuryAudioEngine();
