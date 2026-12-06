"use client";

class FairytaleAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private step = 0;

  // Dreamy fairytale harp / celesta arpeggio (Am9 -> Fmaj7 -> Cmaj7 -> G6)
  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 493.88, 659.25],
    [174.61, 220.0, 261.63, 329.63, 523.25],
    [261.63, 329.63, 392.0, 493.88, 659.25],
    [196.0, 246.94, 293.66, 329.63, 587.33],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) {
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playNote(freq: number, delay = 0, duration = 2.4, volume = 0.022) {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  private playChordCycle() {
    const chord = this.chords[this.step % this.chords.length];
    this.step += 1;
    chord.forEach((freq, idx) => {
      this.playNote(freq, idx * 0.24, 2.8, 0.018);
    });
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return this.isPlaying;
    this.isPlaying = true;
    this.playChordCycle();
    this.loopTimer = window.setInterval(() => {
      if (this.isPlaying) this.playChordCycle();
    }, 3200);
    return true;
  }

  public stop(): boolean {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    return false;
  }

  public toggle(): boolean {
    return this.isPlaying ? this.stop() : this.start();
  }

  public playSparkleChime(pitchOffset = 0) {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const base = 587.33 + pitchOffset * 65;
    this.playNote(base, 0, 0.9, 0.02);
    this.playNote(base * 1.25, 0.09, 1.1, 0.015);
  }
}

export const fairytaleAudio = new FairytaleAudioEngine();
