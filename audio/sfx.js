/**
 * Efectos de sonido + Música Chiptune 8-bits sintetizados con Web Audio API
 * (100% código, sin archivos externos MP3/WAV).
 */
window.SFX = (() => {
  let ctx = null;
  let muted = false;

  // Estado de la música 8-bits
  let musicEnabled = true;
  let musicTimer = null;
  let musicStep = 0;

  // Melodía alegre estilo NES / 8-bits (32 pasos, en Hz; 0 = silencio)
  const MELODY_8BIT = [
    523.25, 0, 659.25, 783.99, 1046.5, 0, 783.99, 659.25,
    587.33, 0, 698.46, 880.0,  783.99, 0, 659.25, 0,
    523.25, 0, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99,
    698.46, 659.25, 587.33, 659.25, 523.25, 0, 0, 0
  ];

  // Línea de bajo 8-bits (onda triangular)
  const BASS_8BIT = [
    130.81, 0, 196.0, 0, 130.81, 0, 196.0, 0,
    146.83, 0, 220.0, 0, 196.0,  0, 146.83, 0,
    130.81, 0, 196.0, 0, 174.61, 0, 130.81, 0,
    146.83, 0, 196.0, 0, 130.81, 0, 196.0, 0
  ];

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", volume = 0.14, delay = 0) {
    if (muted || freq <= 0) return;
    const audio = ensureCtx();
    if (!audio || audio.state !== "running") return;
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

  function playMusicStep() {
    if (!musicEnabled || muted) return;
    const audio = ensureCtx();
    if (!audio || audio.state !== "running") return;

    const lead = MELODY_8BIT[musicStep % MELODY_8BIT.length];
    const bass = BASS_8BIT[musicStep % BASS_8BIT.length];

    if (lead > 0) tone(lead, 0.15, "square", 0.055, 0);
    if (bass > 0) tone(bass, 0.19, "triangle", 0.09, 0);

    musicStep = (musicStep + 1) % MELODY_8BIT.length;
  }

  function startMusic() {
    const audio = ensureCtx();
    musicEnabled = true;
    if (!musicTimer) {
      musicTimer = setInterval(playMusicStep, 175);
    }
    if (audio && audio.state === "running") {
      playMusicStep();
    }
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  return {
    startMusic,
    stopMusic,
    unlock(onUnlocked) {
      const audio = ensureCtx();
      if (!audio) return;
      if (audio.state === "running") {
        if (musicEnabled && !muted && !musicTimer) startMusic();
        if (onUnlocked) onUnlocked();
      } else {
        audio.resume().then(() => {
          if (musicEnabled && !muted) startMusic();
          if (onUnlocked) onUnlocked();
        }).catch(() => {});
      }
    },
    toggleMusic() {
      const audio = ensureCtx();
      // Si el navegador aún tenía el audio bloqueado, el primer clic lo activa
      if (audio && audio.state !== "running") {
        musicEnabled = true;
        audio.resume().then(() => startMusic()).catch(() => {});
        return true;
      }
      musicEnabled = !musicEnabled;
      if (musicEnabled) {
        startMusic();
      } else {
        stopMusic();
      }
      return musicEnabled;
    },
    isMusicPlaying() {
      return musicEnabled && !muted && !!musicTimer && !!ctx && ctx.state === "running";
    },
    toggleMute() {
      muted = !muted;
      if (muted) {
        stopMusic();
      } else if (musicEnabled) {
        startMusic();
      }
      return muted;
    },
    isMuted() {
      return muted;
    },
    click() {
      tone(540, 0.06, "square", 0.06);
    },
    correct() {
      tone(523.25, 0.11, "square", 0.09, 0);
      tone(659.25, 0.11, "square", 0.09, 0.08);
      tone(783.99, 0.18, "square", 0.1, 0.16);
    },
    wrong() {
      tone(240, 0.14, "sawtooth", 0.09, 0);
      tone(175, 0.22, "sawtooth", 0.09, 0.11);
    },
    tick() {
      tone(880, 0.04, "square", 0.05);
    },
    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => tone(n, 0.2, "square", 0.1, i * 0.1));
    }
  };
})();
