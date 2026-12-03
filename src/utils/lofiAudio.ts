import {
  LOFI_BPM,
  LOFI_CHORD_PROGRESSION,
  volumeToGain,
} from './lofiLogic';

class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private mixBus: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private step = 0;
  private nextStepTime = 0;
  private playing = false;
  private volume = 0.35;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.015;
      compressor.release.value = 0.25;

      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 2600;
      warmthFilter.Q.value = 0.5;

      this.mixBus = this.ctx.createGain();
      this.mixBus.gain.value = 1;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      this.mixBus.connect(warmthFilter);
      warmthFilter.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.03 * white) / 1.03;
      const crackle = Math.random() < 0.0007 ? (Math.random() * 2 - 1) * 0.32 : 0;
      data[i] = lastOut * 1.4 + crackle;
    }
    return buffer;
  }

  private startVinylLayer(ctx: AudioContext) {
    if (this.vinylSource || !this.noiseBuffer || !this.mixBus) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1600;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.value = 0.024;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.mixBus);
    src.start();
    this.vinylSource = src;
  }

  private stopVinylLayer() {
    if (this.vinylSource) {
      try {
        this.vinylSource.stop();
        this.vinylSource.disconnect();
      } catch {
        // ignore if already stopped
      }
      this.vinylSource = null;
    }
  }

  private triggerChord(ctx: AudioContext, time: number, notesHz: number[], bassHz: number) {
    if (!this.mixBus) return;

    // Warm sub bass
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(bassHz, time);

    bassGain.gain.setValueAtTime(0.0001, time);
    bassGain.gain.linearRampToValueAtTime(0.18, time + 0.08);
    bassGain.gain.exponentialRampToValueAtTime(0.001, time + 2.8);

    bassOsc.connect(bassGain);
    bassGain.connect(this.mixBus);
    bassOsc.start(time);
    bassOsc.stop(time + 2.9);

    // Rhodes-like chord voices with slight organic stagger
    notesHz.forEach((freq, idx) => {
      if (!this.mixBus) return;
      const strumTime = time + idx * 0.028;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, strumTime);
      osc2.frequency.setValueAtTime(freq * 1.0025, strumTime); // gentle chorus detune

      const chordFilter = ctx.createBiquadFilter();
      chordFilter.type = 'lowpass';
      chordFilter.frequency.setValueAtTime(1150, strumTime);
      chordFilter.frequency.exponentialRampToValueAtTime(520, strumTime + 2.4);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, strumTime);
      voiceGain.gain.linearRampToValueAtTime(0.085, strumTime + 0.06);
      voiceGain.gain.exponentialRampToValueAtTime(0.018, strumTime + 1.5);
      voiceGain.gain.exponentialRampToValueAtTime(0.0008, strumTime + 3.1);

      osc1.connect(chordFilter);
      osc2.connect(chordFilter);
      chordFilter.connect(voiceGain);
      voiceGain.connect(this.mixBus);

      osc1.start(strumTime);
      osc2.start(strumTime);
      osc1.stop(strumTime + 3.2);
      osc2.stop(strumTime + 3.2);
    });
  }

  private triggerSoftBellNote(ctx: AudioContext, time: number, freq: number) {
    if (!this.mixBus) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.032, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.95);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.mixBus);
    osc.start(time);
    osc.stop(time + 1.0);
  }

  private triggerKick(ctx: AudioContext, time: number) {
    if (!this.mixBus) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(105, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

    filter.type = 'lowpass';
    filter.frequency.value = 180;

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.28, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.mixBus);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  private triggerSnare(ctx: AudioContext, time: number) {
    if (!this.mixBus || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1150;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.09, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.mixBus);
    src.start(time, Math.random() * 1.5, 0.12);
  }

  private triggerHat(ctx: AudioContext, time: number, accent: boolean) {
    if (!this.mixBus || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6200;

    const gain = ctx.createGain();
    const peak = accent ? 0.032 : 0.016;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.045);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.mixBus);
    src.start(time, Math.random() * 1.5, 0.06);
  }

  private scheduleStep(ctx: AudioContext, stepIdx: number, baseTime: number) {
    // 16th-note swing on odd 16ths
    const stepDuration = 60 / LOFI_BPM / 4;
    const swingOffset = stepIdx % 2 === 1 ? stepDuration * 0.18 : 0;
    const time = baseTime + swingOffset;

    const barStep = stepIdx % 16;
    const barIndex = Math.floor(stepIdx / 16) % LOFI_CHORD_PROGRESSION.length;
    const chord = LOFI_CHORD_PROGRESSION[barIndex];

    // New chord every bar (16 steps)
    if (barStep === 0) {
      this.triggerChord(ctx, time, chord.notesHz, chord.bassHz);
    }

    // Gentle melodic sparkles on sparse 16ths
    if (barStep === 6 || barStep === 14) {
      const note = chord.notesHz[(barStep + barIndex) % chord.notesHz.length];
      this.triggerSoftBellNote(ctx, time, note);
    }

    // Chillhop kick pattern: beat 1 and syncopated "and" of 2 / beat 3.5
    if (barStep === 0 || barStep === 7 || barStep === 10) {
      this.triggerKick(ctx, time);
    }

    // Soft snare on 2 and 4
    if (barStep === 4 || barStep === 12) {
      this.triggerSnare(ctx, time);
    }

    // Soft 8th-note hats
    if (barStep % 2 === 0) {
      this.triggerHat(ctx, time, barStep % 4 === 0);
    }
  }

  private schedulerTick = () => {
    if (!this.ctx || !this.playing) return;
    const lookahead = 0.2;
    const stepDuration = 60 / LOFI_BPM / 4;

    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.ctx, this.step, this.nextStepTime);
      this.nextStepTime += stepDuration;
      this.step = (this.step + 1) % (16 * LOFI_CHORD_PROGRESSION.length);
    }
  };

  private applyGain() {
    if (!this.ctx || !this.masterGain) return;
    const target = this.playing ? volumeToGain(this.volume, this.muted) : 0;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
  }

  public async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.playing) return;

    this.playing = true;
    this.nextStepTime = ctx.currentTime + 0.05;
    this.startVinylLayer(ctx);
    this.applyGain();
    this.schedulerTick();

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }
    this.timerId = window.setInterval(this.schedulerTick, 60);
  }

  public pause(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.applyGain();
    this.stopVinylLayer();
  }

  public setVolume(volume: number, muted: boolean): void {
    this.volume = volume;
    this.muted = muted;
    this.applyGain();
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.mixBus = null;
      this.masterGain = null;
      this.noiseBuffer = null;
    }
  }
}

export const lofiAudio = new LofiAudioEngine();
