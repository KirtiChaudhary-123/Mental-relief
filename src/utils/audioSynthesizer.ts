// Real Web Audio API synthesizer for ambient soundscapes & mindfulness bells
// Completely client-side, zero external asset dependencies, zero network latency

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private nodes: Record<string, { gainNode: GainNode; stop?: () => void }> = {};

  private getAudioContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play a soft Tibetan singing bowl / mindful meditation chime
  playBell(freq = 432, duration = 3.5) {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Primary tone
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 1.5, now); // Fifth harmonic

      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 2.76, now); // Shimmer harmonic

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(gain);
      osc2.connect(gain);
      osc3.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      osc1.stop(now + duration);
      osc2.stop(now + duration);
      osc3.stop(now + duration);
    } catch (e) {
      console.warn('Audio bell error:', e);
    }
  }

  // Generate pink/white noise buffer
  private createNoiseBuffer(ctx: AudioContext, type: 'pink' | 'white' | 'brown'): AudioBuffer {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;

      if (type === 'white') {
        data[i] = white * 0.15;
      } else if (type === 'brown') {
        lastOut = (lastOut + (0.02 * white)) / 1.02;
        data[i] = lastOut * 1.5;
      } else {
        // Pink noise filter
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  // Start sound track (Rain, Ocean, Singing Bowl drone, Brown Noise)
  startSound(trackId: string, volume = 0.5) {
    try {
      this.stopSound(trackId);
      const ctx = this.getAudioContext();

      if (trackId === 'rain') {
        // Filtered white noise with gentle resonant filter
        const buffer = this.createNoiseBuffer(ctx, 'pink');
        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(volume * 0.4, ctx.currentTime);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        noiseNode.start();

        this.nodes[trackId] = {
          gainNode,
          stop: () => {
            try { noiseNode.stop(); } catch { /* ignore */ }
          }
        };
      } else if (trackId === 'ocean') {
        // Brown noise with undulating LFO gain filter (waves surging)
        const buffer = this.createNoiseBuffer(ctx, 'brown');
        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);

        // LFO for wave rhythm
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // ~8 second wave cycle
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.2, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(volume * 0.5, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(gainNode.gain);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        noiseNode.start();
        lfo.start();

        this.nodes[trackId] = {
          gainNode,
          stop: () => {
            try { noiseNode.stop(); lfo.stop(); } catch { /* ignore */ }
          }
        };
      } else if (trackId === 'singing-bowl') {
        // Deep 432Hz ambient drone with harmonic beating
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(216, ctx.currentTime); // A3 drone

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(217.2, ctx.currentTime); // gentle binaural beat (1.2Hz)

        gainNode.gain.setValueAtTime(volume * 0.35, ctx.currentTime);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start();
        osc2.start();

        this.nodes[trackId] = {
          gainNode,
          stop: () => {
            try { osc1.stop(); osc2.stop(); } catch { /* ignore */ }
          }
        };
      } else if (trackId === 'brown-noise') {
        const buffer = this.createNoiseBuffer(ctx, 'brown');
        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(volume * 0.45, ctx.currentTime);

        noiseNode.connect(gainNode);
        gainNode.connect(ctx.destination);
        noiseNode.start();

        this.nodes[trackId] = {
          gainNode,
          stop: () => {
            try { noiseNode.stop(); } catch { /* ignore */ }
          }
        };
      }
    } catch (err) {
      console.warn('Audio start error:', err);
    }
  }

  setVolume(trackId: string, volume: number) {
    if (this.nodes[trackId] && this.ctx) {
      this.nodes[trackId].gainNode.gain.setValueAtTime(volume * 0.5, this.ctx.currentTime);
    }
  }

  stopSound(trackId: string) {
    if (this.nodes[trackId]) {
      this.nodes[trackId].stop?.();
      delete this.nodes[trackId];
    }
  }

  stopAll() {
    Object.keys(this.nodes).forEach((trackId) => this.stopSound(trackId));
  }
}

export const soundSynth = new AudioSynthesizer();
