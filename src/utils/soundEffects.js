class CyberSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMuted() {
    return this.muted;
  }

  setMuted(value) {
    this.muted = Boolean(value);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      this.playClick();
    }
    return this.muted;
  }

  playTone({ freq = 440, endFreq = null, duration = 0.08, type = 'triangle', volume = 0.05 }) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors triggered before user gesture unlock.
    }
  }

  playBootBeep(step = 1) {
    this.playTone({
      freq: 280 + step * 75,
      endFreq: 380 + step * 95,
      duration: 0.06,
      type: 'sawtooth',
      volume: 0.032,
    });
  }

  playBootComplete() {
    this.playTone({ freq: 220, endFreq: 880, duration: 0.24, type: 'sawtooth', volume: 0.045 });
    setTimeout(() => {
      this.playTone({ freq: 523.25, endFreq: 1046.5, duration: 0.28, type: 'triangle', volume: 0.05 });
    }, 110);
  }

  playHover() {
    this.playTone({ freq: 820, endFreq: 1120, duration: 0.045, type: 'sine', volume: 0.022 });
  }

  playClick() {
    this.playTone({ freq: 620, endFreq: 190, duration: 0.075, type: 'square', volume: 0.03 });
  }

  playModalOpen() {
    this.playTone({ freq: 310, endFreq: 740, duration: 0.16, type: 'sawtooth', volume: 0.035 });
    setTimeout(() => {
      this.playTone({ freq: 740, endFreq: 1220, duration: 0.12, type: 'triangle', volume: 0.028 });
    }, 70);
  }

  playTransmit() {
    const notes = [440, 587.33, 880, 1174.66];
    notes.forEach((n, idx) => {
      setTimeout(() => {
        this.playTone({ freq: n, endFreq: n * 1.05, duration: 0.09, type: 'triangle', volume: 0.04 });
      }, idx * 75);
    });
  }
}

export const soundEngine = new CyberSoundEngine();
