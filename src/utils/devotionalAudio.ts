import type { AudioSampleMeta } from '../types/store';

class DevotionalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private isPlaying = false;
  private isMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 0.16;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTempleBell(freq: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const now = ctx.currentTime;
    const partials = [
      { ratio: 1, amp: 0.45, decay: 2.6 },
      { ratio: 2.0, amp: 0.22, decay: 1.9 },
      { ratio: 2.756, amp: 0.14, decay: 1.4 },
    ];

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * ratio, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }

  start(sample: AudioSampleMeta): void {
    this.stop();
    const ctx = this.ensureContext();
    this.isPlaying = true;
    if (!ctx || !this.masterGain) return;

    // Gentle tanpura-inspired Sa-Pa warm drone
    const freqs = [sample.baseFreqHz / 2, (sample.baseFreqHz / 2) * 1.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.05, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      this.droneOscs.push(osc);
    });

    let step = 0;
    const triggerNote = () => {
      if (!this.isPlaying) return;
      const semitones = sample.scaleOffsets[step % sample.scaleOffsets.length];
      const freq = sample.baseFreqHz * Math.pow(2, semitones / 12);
      this.playTempleBell(freq);
      step += 1;
    };

    triggerNote();
    this.chimeTimer = window.setInterval(triggerNote, sample.bellIntervalMs);
  }

  setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.16,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  stop(): void {
    this.isPlaying = false;
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // oscillator already stopped
      }
    });
    this.droneOscs = [];
  }
}

export const devotionalAudioEngine = new DevotionalAudioEngine();
