/**
 * PHANTOM STUDIOS — Digital Audio Experience Engine
 * Synthesizes next-generation sci-fi sound effects using Web Audio API.
 * 100% offline, zero assets required, fully procedural and GPU/CPU optimized.
 */

class PhantomSoundSystem {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneLfo = null;
    this.droneGain = null;
    this.masterGain = null;
    this.reverbNode = null;
  }

  // Initialize Web Audio Context on first interaction
  init() {
    if (this.ctx) return;
    
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      // Setup Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      
      // Create Reverb / Delay Convolver Approximation for holographic spaces
      this.setupSpaceReverb();

      // Start Deep Ambient Drone
      this.startAmbientDrone();
      
      console.log("Phantom Sound System Initialized Successfully.");
    } catch (e) {
      console.warn("Web Audio API not supported in this browser:", e);
    }
  }

  // Set up a simple synthetic feedback delay for metallic reflections
  setupSpaceReverb() {
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayGain = this.ctx.createGain();
    
    this.delayNode.delayTime.setValueAtTime(0.24, this.ctx.currentTime);
    this.delayGain.gain.setValueAtTime(0.3, this.ctx.currentTime); // feedback amount
    
    // Connect delay loop
    this.delayNode.connect(this.delayGain);
    this.delayGain.connect(this.delayNode);
    
    // Connect delay to master
    this.delayNode.connect(this.masterGain);
  }

  // Start deep atmospheric drone
  startAmbientDrone() {
    if (!this.ctx) return;

    // Sub-bass sine drone
    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sine';
    this.droneOsc1.frequency.setValueAtTime(55.0, this.ctx.currentTime); // A1 note

    // Deep warm triangle drone
    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'triangle';
    this.droneOsc2.frequency.setValueAtTime(55.3, this.ctx.currentTime); // Slightly detuned

    // Lowpass filter for deep warmth
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(110.0, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    // LFO to modulate the filter frequency for swelling effects
    this.droneLfo = this.ctx.createOscillator();
    this.droneLfo.type = 'sine';
    this.droneLfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // 12 seconds per sweep
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(30.0, this.ctx.currentTime); // Sweep by 30Hz

    // Drone Gain
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.18, this.ctx.currentTime); // Subtle volume

    // Connections
    this.droneOsc1.connect(filter);
    this.droneOsc2.connect(filter);
    this.droneLfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    
    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    // Start Oscillators
    this.droneOsc1.start(0);
    this.droneOsc2.start(0);
    this.droneLfo.start(0);
  }

  // Toggle Mute State with Smooth Volume Fade
  toggleMute() {
    this.init();
    if (!this.ctx) return true;
    
    // Resume context if suspended (browser security)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isMuted) {
      // Fade In
      this.masterGain.gain.linearRampToValueAtTime(0.5, this.ctx.currentTime + 1.2);
      this.isMuted = false;
      this.playGlassChime(); // Audio feedback of activation
    } else {
      // Fade Out
      this.masterGain.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.6);
      this.isMuted = true;
    }
    return this.isMuted;
  }

  // Play Futuristic Hover Beep
  playHover() {
    if (!this.ctx || this.isMuted) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.12);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.16);
  }

  // Play Tactile Digital Click
  playClick() {
    if (!this.ctx || this.isMuted) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
    osc.frequency.setValueAtTime(700, this.ctx.currentTime + 0.01);

    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.001, this.ctx.currentTime + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  // Play Holographic Glass Chime (for luxury selections)
  playGlassChime() {
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    
    // Play a lovely major triad chime
    const frequencies = [880, 1100, 1320, 1760];
    
    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.03);
      
      // Exp decay
      oscGain.gain.setValueAtTime(0.0, now);
      oscGain.gain.linearRampToValueAtTime(0.035, now + idx * 0.03 + 0.01);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.03 + 0.8);
      
      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      
      // Connect some high-end chime to delay loop
      if (idx === 3) {
        oscGain.connect(this.delayNode);
      }

      osc.start(now + idx * 0.03);
      osc.stop(now + idx * 0.03 + 0.9);
    });
  }

  // Play Transition Swoosh
  playSwoosh() {
    if (!this.ctx || this.isMuted) return;

    const bufferSize = this.ctx.sampleRate * 0.5; // 0.5 seconds
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Fill buffer with white noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(4.0, this.ctx.currentTime);
    
    // Sweep frequency up then down
    filter.frequency.setValueAtTime(150, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.2);
    filter.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.5);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.07, this.ctx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noiseSource.start();
    noiseSource.stop(this.ctx.currentTime + 0.5);
  }

  // Play Cyberpunk Sci-Fi Alert (Holographic alert chime)
  playAlert() {
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.setValueAtTime(800, now + 0.08);
    osc.frequency.setValueAtTime(1000, now + 0.16);
    
    gain.gain.setValueAtTime(0.015, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

// Export singleton instance to window object
window.phantomSound = new PhantomSoundSystem();
