// Web Audio API Synthesized Sound FX (Zero external dependencies, 100% offline)
import { ensurePlaybackAudioSession } from './speech';

class SoundFXManager {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    ensurePlaybackAudioSession();
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.compressor) {
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(10, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.1, this.ctx.currentTime);
      this.compressor.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private getDestination(ctx: AudioContext): AudioNode {
    return this.compressor || ctx.destination;
  }

  // Pleasant Duolingo-style bright success chime (C5 -> G5)
  public playSuccess() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';

      // First note (523.25 Hz - C5)
      osc1.frequency.setValueAtTime(523.25, now);
      // Second note (783.99 Hz - G5)
      osc2.frequency.setValueAtTime(783.99, now + 0.08);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.6, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(this.getDestination(ctx));

      osc1.start(now);
      osc1.stop(now + 0.12);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.35);
    } catch (e) {
      // Audio error ignored safely
    }
  }

  // Gentle low wrong sound
  public playWrong() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.55, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gainNode);
      gainNode.connect(this.getDestination(ctx));

      osc.start(now);
      osc.stop(now + 0.28);
    } catch (e) {
      // Audio error ignored safely
    }
  }

  // Fanfare for completing lesson or milestone
  public playLevelUp() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.1;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.65, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);

        osc.connect(gain);
        gain.connect(this.getDestination(ctx));

        osc.start(start);
        osc.stop(start + 0.4);
      });
    } catch (e) {
      // Audio error ignored safely
    }
  }
}

export const soundFx = new SoundFXManager();
