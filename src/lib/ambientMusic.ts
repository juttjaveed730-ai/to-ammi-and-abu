/**
 * Soft warm music-box / felt-piano ambient synthesizer using the native Web Audio API.
 * Zero external audio URLs, instant playback, gentle emotional D-major-9 progression.
 */
class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private playing = false;
  private step = 0;
  private volume = 0.28;

  // Serene warm progression: Dmaj9 -> Bm9 -> Gmaj7 -> Asus4/A
  private readonly chords: number[][] = [
    [293.66, 369.99, 440.0, 554.37, 659.25], // Dmaj9
    [246.94, 329.63, 369.99, 440.0, 554.37], // Bm11
    [196.0, 293.66, 369.99, 493.88, 587.33], // Gmaj9
    [220.0, 293.66, 329.63, 440.0, 554.37],  // A6/9
  ];

  // Delicate high bell melody notes spaced tenderly
  private readonly melody: (number | null)[] = [
    739.99, null, 659.25, 587.33, null, 440.0, null, null,
    587.33, null, 659.25, 739.99, null, 880.0, null, null,
    739.99, null, 659.25, 587.33, null, 493.88, null, null,
    554.37, null, 440.0, null, 369.99, null, null, null,
  ];

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playWarmPad(freqs: number[], startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    // Soft low-pass filter for warm intimate feel
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;
    filter.connect(this.masterGain);

    freqs.slice(0, 4).forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), startTime);

      const peak = idx === 0 ? 0.1 : 0.032;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 1.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    });
  }

  private playNote(freq: number, startTime: number, volume = 0.09, decay = 2.6) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay);

    overGain.gain.setValueAtTime(0.0001, startTime);
    overGain.gain.linearRampToValueAtTime(volume * 0.18, startTime + 0.02);
    overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay * 0.45);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + decay + 0.1);
    overtone.stop(startTime + decay + 0.1);
  }

  public async start(): Promise<void> {
    if (this.playing) return;
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.playing = true;
    const now = ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain?.gain.linearRampToValueAtTime(this.volume, now + 0.9);

    const beatMs = 680;
    const tick = () => {
      if (!this.playing || !this.ctx) return;
      const t = this.ctx.currentTime + 0.02;
      const chordIndex = Math.floor(this.step / 8) % this.chords.length;
      const beatInBar = this.step % 8;
      const chord = this.chords[chordIndex];

      if (beatInBar === 0) {
        this.playWarmPad(chord, t, (beatMs * 8.4) / 1000);
      }

      // Gentle arpeggio pluck
      const arpNote = chord[beatInBar % chord.length];
      if (beatInBar % 2 === 0 || beatInBar === 5) {
        this.playNote(arpNote, t, 0.055, 2.2);
      }

      // Delicate upper melody line
      const melNote = this.melody[this.step % this.melody.length];
      if (melNote) {
        this.playNote(melNote, t + 0.08, 0.065, 3.0);
      }

      this.step += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, beatMs);
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(0.6, next));
    if (this.playing && this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.12);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const ambientMusic = new AmbientMusicEngine();
