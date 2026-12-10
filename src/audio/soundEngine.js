/**
 * Procedural Web Audio API Sound & Dive-Bar Jukebox Engine
 * Mobile-hardened (iOS Safari & Android Chrome unlock), soft-limited master bus,
 * punchy multi-tier combat SFX, and a gritty blues-rock dive-bar jukebox groove.
 */
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.compressor = null;
    this._cachedNoise = null;
    this._driveCurve = null;
    this._iosUnlocked = false;
    this._visibilityBound = false;
    this._punchToggle = 0;

    this.muted = false;
    this.musicTimer = null;
    this.beatStep = 0;
    this.isMusicPlaying = false;
  }

  /**
   * Ensure AudioContext, master limiter bus, and reusable buffers exist.
   * Safe to call repeatedly on any interaction.
   */
  ensure() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master dynamics compressor so layered hits + jukebox never clip phone speakers
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -9;
      this.compressor.knee.value = 16;
      this.compressor.ratio.value = 6;
      this.compressor.attack.value = 0.003;
      this.compressor.release.value = 0.14;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.96;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.72;

      this.sfxGain.connect(this.compressor);
      this.musicGain.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this._cachedNoise = this._createNoiseBuffer(1.5);
      this._driveCurve = this._makeDistortionCurve(28);

      this.ctx.addEventListener?.('statechange', () => {
        if (this.ctx && this.ctx.state === 'running') {
          this._iosUnlocked = true;
        }
      });

      if (!this._visibilityBound && typeof document !== 'undefined') {
        this._visibilityBound = true;
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && this.ctx && !this.muted) {
            if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
              this.ctx.resume().catch(() => {});
            }
          }
        });
      }
    }

    if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * Bulletproof iOS Safari & Android Chrome Web Audio unlock.
   * Safe to call on first touchstart / pointerdown / keydown / click.
   * Plays a silent 1-sample buffer to wake locked mobile audio hardware.
   */
  unlock() {
    this.ensure();
    if (!this.ctx) return false;

    try {
      if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
        this.ctx.resume().catch(() => {});
      }

      if (!this._iosUnlocked || this.ctx.state !== 'running') {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(this.ctx.destination);
        if (typeof src.start === 'function') {
          src.start(0);
        } else if (typeof src.noteOn === 'function') {
          src.noteOn(0);
        }
        src.onended = () => {
          src.disconnect();
          if (this.ctx && this.ctx.state === 'running') {
            this._iosUnlocked = true;
          }
        };
      }
      return true;
    } catch {
      return false;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.012);
    }
    return this.muted;
  }

  _createNoiseBuffer(duration = 1.5) {
    const sr = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sr * duration));
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  _makeDistortionCurve(amount = 24) {
    const samples = 256;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  /** Backwards-compatible noise buffer helper (reuses cached buffer when <= 1.5s) */
  _noiseBuffer(duration = 0.25) {
    if (this._cachedNoise && duration <= this._cachedNoise.duration) {
      return this._cachedNoise;
    }
    return this._createNoiseBuffer(duration);
  }

  /** Helper to create a noise BufferSource with a randomized offset inside the cached buffer */
  _spawnNoise(duration, when) {
    const buf = this._noiseBuffer(duration);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const maxOffset = Math.max(0, buf.duration - duration - 0.02);
    const offset = maxOffset > 0 ? Math.random() * maxOffset : 0;
    src.start(when, offset, duration);
    return src;
  }

  _sfxOut() {
    return this.sfxGain || this.ctx.destination;
  }

  _musicOut() {
    return this.musicGain || this.ctx.destination;
  }

  playWhoosh(heavy = false) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const dur = heavy ? 0.19 : 0.14;
    const pitchJitter = 0.92 + Math.random() * 0.16;

    const src = this._spawnNoise(dur, now);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime((heavy ? 760 : 980) * pitchJitter, now);
    filter.frequency.exponentialRampToValueAtTime((heavy ? 210 : 280) * pitchJitter, now + dur * 0.88);
    filter.Q.value = heavy ? 1.3 : 1.7;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(heavy ? 0.24 : 0.17, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter).connect(gain).connect(this._sfxOut());
  }

  /** Crisp, airy dodge/weave whoosh + subtle boot scuff on hardwood */
  playDodgeWhoosh() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    // Sweeping air whoosh (rises then dips for side-step velocity feel)
    const src = this._spawnNoise(0.18, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(420, now);
    bp.frequency.exponentialRampToValueAtTime(1650, now + 0.055);
    bp.frequency.exponentialRampToValueAtTime(340, now + 0.17);
    bp.Q.value = 1.9;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.01, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.175);
    src.connect(bp).connect(g).connect(out);

    // Quick boot-pivot scuff on the bar floor
    const scuff = this._spawnNoise(0.06, now + 0.015);
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2400, now + 0.015);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.08, now + 0.015);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    scuff.connect(hp).connect(sg).connect(out);
  }

  /**
   * Upgraded punch SFX with distinct jab, cross, and bone-rattling haymaker bass drops!
   * Backwards-compatible: accepts boolean (false = jab/cross, true = haymaker)
   * OR combo step (1 / 'jab', 2 / 'cross', 3 / 'haymaker' / 'heavy').
   */
  playPunch(heavyOrStep = false) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const jitter = 0.95 + Math.random() * 0.1;

    // Resolve tier: 1 = jab, 2 = cross, 3 = haymaker
    let tier = 1;
    if (heavyOrStep === true || heavyOrStep === 3 || heavyOrStep === 'haymaker' || heavyOrStep === 'heavy') {
      tier = 3;
    } else if (heavyOrStep === 2 || heavyOrStep === 'cross') {
      tier = 2;
    } else if (heavyOrStep === 1 || heavyOrStep === 'jab') {
      tier = 1;
    } else {
      // Legacy boolean false: subtly alternate jab & cross feel so combos sound alive
      this._punchToggle = (this._punchToggle + 1) % 2;
      tier = this._punchToggle === 0 ? 1 : 2;
    }

    if (tier === 3) {
      // === HAYMAKER: Bone-rattling sub-bass drop + overdriven body crunch + explosive slap ===
      const sub = this.ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(160 * jitter, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.28);
      const subG = this.ctx.createGain();
      subG.gain.setValueAtTime(0.76, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.31);
      sub.connect(subG).connect(out);
      sub.start(now);
      sub.stop(now + 0.33);

      // Overdriven mid-punch body thump
      const body = this.ctx.createOscillator();
      body.type = 'triangle';
      body.frequency.setValueAtTime(240 * jitter, now);
      body.frequency.exponentialRampToValueAtTime(48, now + 0.18);
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this._driveCurve;
      const bodyFilt = this.ctx.createBiquadFilter();
      bodyFilt.type = 'lowpass';
      bodyFilt.frequency.setValueAtTime(720, now);
      const bodyG = this.ctx.createGain();
      bodyG.gain.setValueAtTime(0.45, now);
      bodyG.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      body.connect(shaper).connect(bodyFilt).connect(bodyG).connect(out);
      body.start(now);
      body.stop(now + 0.22);

      // Explosive meaty crack transient
      const slap = this._spawnNoise(0.16, now);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3200, now);
      lp.frequency.exponentialRampToValueAtTime(280, now + 0.15);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.52, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.155);
      slap.connect(lp).connect(ng).connect(out);
      return;
    }

    if (tier === 2) {
      // === CROSS: Tight, meaty hook/cross snap ===
      const sub = this.ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(178 * jitter, now);
      sub.frequency.exponentialRampToValueAtTime(40, now + 0.16);
      const subG = this.ctx.createGain();
      subG.gain.setValueAtTime(0.52, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.175);
      sub.connect(subG).connect(out);
      sub.start(now);
      sub.stop(now + 0.19);

      // Punchy chest pop
      const pop = this.ctx.createOscillator();
      pop.type = 'triangle';
      pop.frequency.setValueAtTime(310 * jitter, now);
      pop.frequency.exponentialRampToValueAtTime(84, now + 0.085);
      const popG = this.ctx.createGain();
      popG.gain.setValueAtTime(0.28, now);
      popG.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      pop.connect(popG).connect(out);
      pop.start(now);
      pop.stop(now + 0.1);

      // Crisp slap transient
      const slap = this._spawnNoise(0.12, now);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2400, now);
      lp.frequency.exponentialRampToValueAtTime(360, now + 0.11);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.34, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.115);
      slap.connect(lp).connect(ng).connect(out);
      return;
    }

    // === JAB: Fast, crisp, percussive knuckle snap ===
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(208 * jitter, now);
    sub.frequency.exponentialRampToValueAtTime(54, now + 0.11);
    const subG = this.ctx.createGain();
    subG.gain.setValueAtTime(0.42, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.125);
    sub.connect(subG).connect(out);
    sub.start(now);
    sub.stop(now + 0.13);

    const slap = this._spawnNoise(0.085, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1950 * jitter, now);
    bp.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    bp.Q.value = 1.1;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.32, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    slap.connect(bp).connect(ng).connect(out);
  }

  /** Exciting dive-bar combo milestone accent (scales energy with combo count!) */
  playComboMilestone(combo = 3) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    // Scale chord pitch up across tiers (3, 5, 8, 12+)
    let root = 329.63; // E4
    if (combo >= 12) root = 493.88; // B4
    else if (combo >= 8) root = 440.0; // A4
    else if (combo >= 5) root = 392.0; // G4

    const notes = combo >= 8 ? [root, root * 1.25, root * 1.5, root * 2] : [root, root * 1.5, root * 2];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.032;
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(2800, t);
      filt.frequency.exponentialRampToValueAtTime(900, t + 0.28);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(idx === notes.length - 1 ? 0.14 : 0.11, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);

      osc.connect(filt).connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  /** Magical hippie fairy sparkle harp glissando for Skylar the Starboi! */
  playFairyChime() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.15, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  /** Crisp cash-grab sparkle ding when collecting Skylar's dollar bills! */
  playCashPickup() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    [1174.66, 1567.98].forEach((freq, i) => {
      const t = now + i * 0.06;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  /** Gritty heavy oak table / barstool scraping across dive-bar floorboards */
  playTableScrape() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const jitter = 0.9 + Math.random() * 0.2;

    // Resonant wood-floor groan
    const groan = this.ctx.createOscillator();
    groan.type = 'sawtooth';
    groan.frequency.setValueAtTime(118 * jitter, now);
    groan.frequency.linearRampToValueAtTime(86 * jitter, now + 0.12);
    groan.frequency.linearRampToValueAtTime(132 * jitter, now + 0.24);

    const bp1 = this.ctx.createBiquadFilter();
    bp1.type = 'bandpass';
    bp1.frequency.setValueAtTime(340, now);
    bp1.Q.value = 3.2;

    const gg = this.ctx.createGain();
    gg.gain.setValueAtTime(0.01, now);
    gg.gain.linearRampToValueAtTime(0.22, now + 0.04);
    gg.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    groan.connect(bp1).connect(gg).connect(out);
    groan.start(now);
    groan.stop(now + 0.28);

    // Gritty hardwood friction noise
    const grit = this._spawnNoise(0.26, now);
    const bp2 = this.ctx.createBiquadFilter();
    bp2.type = 'bandpass';
    bp2.frequency.setValueAtTime(680 * jitter, now);
    bp2.frequency.linearRampToValueAtTime(1020 * jitter, now + 0.14);
    bp2.frequency.linearRampToValueAtTime(480 * jitter, now + 0.25);
    bp2.Q.value = 2.0;

    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.01, now);
    ng.gain.linearRampToValueAtTime(0.18, now + 0.035);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    grit.connect(bp2).connect(ng).connect(out);
  }

  /** Crisp, subtle tactile UI / touch-button tap */
  playButtonTap() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.038);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.042);

    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.048);
  }

  playWoodSlam() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    // Heavy hollow oak thud
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(148, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.27);

    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(460, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.62, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.29);

    osc.connect(filt).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.31);

    // Splintering crack noise
    const src = this._spawnNoise(0.19, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1200, now);
    bp.Q.value = 0.9;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.38, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.185);
    src.connect(bp).connect(ng).connect(out);
  }

  /** Iconic Louisville Slugger hardwood baseball bat crack! */
  playBatCrack() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const jitter = 0.96 + Math.random() * 0.08;

    // Primary resonant hardwood crack formant
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(560 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.095);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.7, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.145);
    osc.connect(og).connect(out);
    osc.start(now);
    osc.stop(now + 0.16);

    // High dry ash-wood ring overtone
    const ring = this.ctx.createOscillator();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(1320 * jitter, now);
    ring.frequency.exponentialRampToValueAtTime(640, now + 0.065);
    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.26, now);
    rg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    ring.connect(rg).connect(out);
    ring.start(now);
    ring.stop(now + 0.085);

    // Low impact wallop underneath the crack
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.18);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.45, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    sub.connect(sg).connect(out);
    sub.start(now);
    sub.stop(now + 0.2);

    // Sharp dry snap transient
    const src = this._spawnNoise(0.09, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2100, now);
    bp.Q.value = 1.9;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.58, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    src.connect(bp).connect(ng).connect(out);
  }

  playGlassCrash() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const freqs = [2450, 3180, 4280, 5620, 3890];
    freqs.forEach((f, i) => {
      const t = now + i * 0.015;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f + Math.random() * 220, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.085, t);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22 + i * 0.03);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(now + 0.32);
    });

    // High crystalline shatter scatter
    const scatter = this._spawnNoise(0.16, now);
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(3800, now);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.15, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.155);
    scatter.connect(hp).connect(sg).connect(out);
  }

  playBeerSpray() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    const src = this._spawnNoise(0.46, now);
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2200, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.25, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    src.connect(hp).connect(g).connect(out);
  }

  playRecordScratch() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(790, now + 0.24);
    osc.frequency.exponentialRampToValueAtTime(88, now + 0.38);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.23, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.42);

    // Vinyl needle grit
    const grit = this._spawnNoise(0.35, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800, now);
    bp.Q.value = 2.2;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.11, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    grit.connect(bp).connect(ng).connect(out);
  }

  playPintDrink() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    [330, 440, 587, 660].forEach((freq, i) => {
      const t = now + i * 0.07;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.17, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  /** Victory beer chug: rhythmic gulps + triumphant "AAAH!" & bar cheer chord! */
  playChugCelebration() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    // 5 rhythmic glug-glug-glug gulps
    for (let i = 0; i < 5; i++) {
      const t = now + 0.55 + i * 0.34;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.12);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.22);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.01, t);
      g.gain.linearRampToValueAtTime(0.29, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.26);
    }

    // Satisfying "AAAH!" exhale + victorious rock power chord at 2.45s
    const tFin = now + 2.45;
    const src = this._spawnNoise(0.55, tFin);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1100, tFin);
    bp.Q.value = 1.4;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.01, tFin);
    ng.gain.linearRampToValueAtTime(0.22, tFin + 0.08);
    ng.gain.exponentialRampToValueAtTime(0.001, tFin + 0.54);
    src.connect(bp).connect(ng).connect(out);

    // Triumphant brassy blues-rock victory chord
    [220, 277.18, 329.63, 440].forEach((freq) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, tFin);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.12, tFin);
      g.gain.exponentialRampToValueAtTime(0.001, tFin + 1.15);
      osc.connect(g).connect(out);
      osc.start(tFin);
      osc.stop(tFin + 1.2);
    });
  }

  playCrowdOoh() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();
    [215, 272, 328, 392].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * (1.14 + idx * 0.015), now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.86, now + 0.44);
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 640 + idx * 70;
      filt.Q.value = 2.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.01, now);
      g.gain.linearRampToValueAtTime(0.075, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.47);
      osc.connect(filt).connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.5);
    });
  }

  playKO() {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const out = this._sfxOut();

    // Cinematic sub-bass boom
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(26, now + 0.65);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.75, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.75);

    // Metallic boxing/bar-bell KO ring!
    [880, 1318.5, 2112].forEach((f, i) => {
      const bell = this.ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(f, now + 0.03);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(i === 0 ? 0.16 : 0.07, now + 0.03);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
      bell.connect(bg).connect(out);
      bell.start(now + 0.03);
      bell.stop(now + 0.85);
    });

    // Impact air shockwave
    const burst = this._spawnNoise(0.28, now);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1600, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 0.27);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.32, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    burst.connect(lp).connect(ng).connect(out);
  }

  /** Gritty electric blues-rock guitar power-chord / double-stop stab for jukebox */
  _playGuitarStab(freqs, now, duration = 0.26, gainPeak = 0.075) {
    const out = this._musicOut();
    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this._driveCurve;

    const amp = this.ctx.createBiquadFilter();
    amp.type = 'bandpass';
    amp.frequency.setValueAtTime(1150, now);
    amp.Q.value = 0.85;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    shaper.connect(amp).connect(env).connect(out);

    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(shaper);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    });
  }

  /** Gritty Dive-Bar Blues-Rock Jukebox Groove (32-step E-A-B-E progression + guitar stabs!) */
  startJukebox() {
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;

    // 32-step (4-bar) driving blues-rock boogie bassline (E -> E -> A -> B/A turnaround)
    const bassLine = [
      // Bar 1 (E7)
      82.41, 82.41, 98.0, 103.83, 123.47, 110.0, 98.0, 82.41,
      // Bar 2 (E7)
      82.41, 82.41, 123.47, 138.59, 146.83, 138.59, 123.47, 98.0,
      // Bar 3 (A7)
      110.0, 110.0, 130.81, 138.59, 164.81, 146.83, 130.81, 110.0,
      // Bar 4 (B7 -> A7 -> E turnaround)
      123.47, 123.47, 146.83, 123.47, 110.0, 98.0, 92.5, 82.41,
    ];

    // Blues guitar riff stabs keyed by step index
    const guitarStabs = {
      0: { freqs: [164.81, 246.94, 329.63], dur: 0.28, gain: 0.072 }, // E5 power chord
      6: { freqs: [196.0, 293.66], dur: 0.16, gain: 0.055 }, // G5 pickup
      8: { freqs: [164.81, 246.94, 329.63], dur: 0.24, gain: 0.068 }, // E5 chop
      13: { freqs: [293.66, 392.0], dur: 0.15, gain: 0.05 }, // D-G blues lick
      16: { freqs: [220.0, 329.63, 440.0], dur: 0.3, gain: 0.072 }, // A5 power chord
      22: { freqs: [196.0, 293.66], dur: 0.16, gain: 0.055 }, // G5 chop
      24: { freqs: [246.94, 369.99], dur: 0.24, gain: 0.07 }, // B5 turnaround
      28: { freqs: [220.0, 329.63], dur: 0.2, gain: 0.065 }, // A5 turnaround
      30: { freqs: [196.0, 246.94], dur: 0.15, gain: 0.055 }, // G-B lead-in
    };

    this.musicTimer = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const step = this.beatStep % 32;
      const barStep = step % 8;
      this.beatStep++;

      const out = this._musicOut();

      // 1. Punchy Blues-Rock Walking Bass (triangle sub + warm lowpassed saw bite)
      const freq = bassLine[step];
      const bassSub = this.ctx.createOscillator();
      bassSub.type = 'triangle';
      bassSub.frequency.setValueAtTime(freq, now);

      const bassGrit = this.ctx.createOscillator();
      bassGrit.type = 'sawtooth';
      bassGrit.frequency.setValueAtTime(freq, now);

      const bassFilt = this.ctx.createBiquadFilter();
      bassFilt.type = 'lowpass';
      bassFilt.frequency.setValueAtTime(barStep === 0 ? 520 : 380, now);
      bassFilt.frequency.exponentialRampToValueAtTime(160, now + 0.19);

      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(barStep === 0 ? 0.11 : 0.085, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.21);

      bassSub.connect(bg);
      bassGrit.connect(bassFilt).connect(bg);
      bg.connect(out);
      bassSub.start(now);
      bassGrit.start(now);
      bassSub.stop(now + 0.22);
      bassGrit.stop(now + 0.22);

      // 2. Kick Drum (beats 1 & 3 + gritty syncopated pickup on step 5/7)
      if (barStep === 0 || barStep === 4 || (step % 16 === 11)) {
        const kick = this.ctx.createOscillator();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, now);
        kick.frequency.exponentialRampToValueAtTime(36, now + 0.1);
        const kg = this.ctx.createGain();
        kg.gain.setValueAtTime(barStep === 0 ? 0.18 : 0.14, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        kick.connect(kg).connect(out);
        kick.start(now);
        kick.stop(now + 0.13);
      }

      // 3. Snare Drum on backbeats (steps 2 & 6)
      if (barStep === 2 || barStep === 6) {
        // Snare wires snap
        const src = this._spawnNoise(0.11, now);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1650, now);
        bp.Q.value = 0.9;
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.085, now);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.105);
        src.connect(bp).connect(sg).connect(out);

        // Snare drum body pop
        const body = this.ctx.createOscillator();
        body.type = 'triangle';
        body.frequency.setValueAtTime(195, now);
        body.frequency.exponentialRampToValueAtTime(95, now + 0.06);
        const bodyG = this.ctx.createGain();
        bodyG.gain.setValueAtTime(0.075, now);
        bodyG.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        body.connect(bodyG).connect(out);
        body.start(now);
        body.stop(now + 0.07);
      }

      // 4. Shuffling Hi-Hat groove on every 8th (open hat sizzle on bar-end turnaround!)
      const isOpenHat = step === 15 || step === 31;
      const hatDur = isOpenHat ? 0.17 : 0.045;
      const hat = this._spawnNoise(hatDur, now);
      const hatHp = this.ctx.createBiquadFilter();
      hatHp.type = 'highpass';
      hatHp.frequency.setValueAtTime(isOpenHat ? 5800 : 7200, now);
      const hg = this.ctx.createGain();
      const hatVol = isOpenHat ? 0.045 : barStep % 2 === 0 ? 0.036 : 0.022;
      hg.gain.setValueAtTime(hatVol, now);
      hg.gain.exponentialRampToValueAtTime(0.001, now + hatDur);
      hat.connect(hatHp).connect(hg).connect(out);

      // 5. Gritty Electric Blues Guitar Riff Stabs
      const stab = guitarStabs[step];
      if (stab) {
        // Play most stabs consistently, slightly spice off-beat licks for organic jukebox vibe
        if (barStep === 0 || Math.random() < 0.78) {
          this._playGuitarStab(stab.freqs, now, stab.dur, stab.gain);
        }
      }
    }, 215);
  }

  stopJukebox() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.isMusicPlaying = false;
  }

  /** Crisp high-voltage electrical short-circuit zap for the smashed jukebox! */
  playElectricZap() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const out = this.sfxGain;

    // Crackling sawtooth electrical arc
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);
    osc.frequency.setValueAtTime(980, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.22);

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800, now);
    bp.Q.value = 1.6;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(bp).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.25);

    // Crackle noise burst
    const n = this._spawnNoise(0.18, now);
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2800, now);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.22, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    n.connect(hp).connect(ng).connect(out);
  }

  /** Dramatic jukebox smash: vinyl power-down groan + short-circuit zap + brief music dip! */
  playJukeboxSmash() {
    this.playRecordScratch();
    this.playGlassCrash();
    this.playElectricZap();
    if (this.ctx && this.musicGain && !this.muted) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(0.06, now);
      this.musicGain.gain.setValueAtTime(0.06, now + 1.45);
      this.musicGain.gain.linearRampToValueAtTime(0.72, now + 2.4);
    }
  }

  /** Wailing 2-tone Kirkwood PD police siren burst for when someone hits Korie Haris! */
  playPoliceSiren() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const out = this.sfxGain;

    for (let cycle = 0; cycle < 3; cycle++) {
      const t0 = now + cycle * 0.62;
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(660, t0);
      osc.frequency.linearRampToValueAtTime(1180, t0 + 0.31);
      osc.frequency.linearRampToValueAtTime(640, t0 + 0.6);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, t0);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.16, t0 + 0.05);
      g.gain.setValueAtTime(0.15, t0 + 0.52);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.61);

      osc.connect(lp).connect(g).connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.62);
    }
  }

  /** Crisp high-speed pub dart zip-whoosh! */
  playDartThrow() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const out = this.sfxGain;
    const src = this._spawnNoise(0.09, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3400, now);
    bp.frequency.exponentialRampToValueAtTime(1200, now + 0.085);
    bp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.088);
    src.connect(bp).connect(g).connect(out);
  }

  /** Satisfying sharp THWACK when a steel-tip dart sticks bullseye! */
  playDartHit() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const out = this.sfxGain;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  /** Retro arcade full-heal + power-up fanfare for the Level 1 Bathroom pit stop! */
  playBathroomPowerUp() {
    this.ensure();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const out = this.sfxGain;

    // Quick water whoosh + rising arcade power-up arpeggio!
    const whoosh = this._spawnNoise(0.28, now);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.25);
    const wg = this.ctx.createGain();
    wg.gain.setValueAtTime(0.14, now);
    wg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    whoosh.connect(bp).connect(wg).connect(out);

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const t0 = now + 0.22 + idx * 0.085;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.22, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      osc.connect(g).connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.24);
    });
  }
}
