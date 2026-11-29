/**
 * Efectos de sonido sintetizados con Web Audio API (sin archivos externos).
 */
window.SFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, duration, type = "sine", volume = 0.14, delay = 0) {
    if (muted) return;
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    click() {
      tone(540, 0.06, "triangle", 0.08);
    },
    correct() {
      tone(523.25, 0.12, "triangle", 0.14, 0);
      tone(659.25, 0.12, "triangle", 0.14, 0.09);
      tone(783.99, 0.2, "triangle", 0.16, 0.18);
    },
    wrong() {
      tone(240, 0.16, "sawtooth", 0.1, 0);
      tone(185, 0.24, "sawtooth", 0.1, 0.12);
    },
    tick() {
      tone(880, 0.04, "sine", 0.06);
    },
    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => tone(n, 0.22, "triangle", 0.16, i * 0.11));
    }
  };
})();
