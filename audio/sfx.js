/**
 * Efectos de sonido + 6 Músicas Chiptune 8-bits (Menú + 5 Niveles)
 * + Fanfarria de fase completada y Gran Fanfarria de nivel completado.
 * 100% Web Audio API sin archivos externos.
 */
window.SFX = (() => {
  let ctx = null;
  let muted = false;

  let musicEnabled = true;
  let musicTimer = null;
  let musicStep = 0;
  let currentTrackId = "menu";
  let duckUntil = 0;

  // 6 pistas 8-bits distintas (melodía + bajo + tempo en ms por paso)
  const TRACKS = {
    menu: {
      tempo: 175,
      leadWave: "square",
      melody: [
        523.25, 0, 659.25, 783.99, 1046.5, 0, 783.99, 659.25,
        587.33, 0, 698.46, 880.0,  783.99, 0, 659.25, 0,
        523.25, 0, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99,
        698.46, 659.25, 587.33, 659.25, 523.25, 0, 0, 0
      ],
      bass: [
        130.81, 0, 196.0, 0, 130.81, 0, 196.0, 0,
        146.83, 0, 220.0, 0, 196.0,  0, 146.83, 0,
        130.81, 0, 196.0, 0, 174.61, 0, 130.81, 0,
        146.83, 0, 196.0, 0, 130.81, 0, 196.0, 0
      ]
    },
    // Nivel 1: Nutrición (fresco, alegre, Do mayor)
    level1: {
      tempo: 170,
      leadWave: "square",
      melody: [
        523.25, 659.25, 783.99, 659.25, 880.0, 0, 783.99, 0,
        698.46, 659.25, 587.33, 659.25, 523.25, 0, 392.0, 0,
        523.25, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, 0,
        880.0, 783.99, 698.46, 587.33, 523.25, 0, 0, 0
      ],
      bass: [
        130.81, 0, 164.81, 0, 174.61, 0, 196.0, 0,
        146.83, 0, 196.0,  0, 130.81, 0, 196.0, 0,
        130.81, 0, 164.81, 0, 174.61, 0, 196.0, 0,
        174.61, 0, 196.0,  0, 130.81, 0, 130.81, 0
      ]
    },
    // Nivel 2: Digestivo (saltarino y curioso, Sol mayor)
    level2: {
      tempo: 162,
      leadWave: "square",
      melody: [
        392.0, 493.88, 587.33, 0, 659.25, 587.33, 493.88, 0,
        440.0, 523.25, 659.25, 0, 587.33, 0, 493.88, 0,
        392.0, 493.88, 587.33, 783.99, 739.99, 659.25, 587.33, 493.88,
        523.25, 493.88, 440.0, 587.33, 392.0, 0, 0, 0
      ],
      bass: [
        196.0, 0, 146.83, 0, 196.0, 0, 146.83, 0,
        220.0, 0, 164.81, 0, 146.83, 0, 196.0, 0,
        196.0, 0, 146.83, 0, 164.81, 0, 196.0, 0,
        130.81, 0, 146.83, 0, 196.0, 0, 196.0, 0
      ]
    },
    // Nivel 3: Respiratorio (ligero y aéreo, Fa mayor)
    level3: {
      tempo: 155,
      leadWave: "triangle",
      melody: [
        698.46, 0, 880.0, 1046.5, 932.33, 880.0, 698.46, 0,
        587.33, 698.46, 783.99, 880.0, 783.99, 0, 523.25, 0,
        698.46, 783.99, 880.0, 1046.5, 1174.66, 1046.5, 932.33, 880.0,
        783.99, 698.46, 659.25, 783.99, 698.46, 0, 0, 0
      ],
      bass: [
        174.61, 0, 220.0, 0, 233.08, 0, 174.61, 0,
        146.83, 0, 196.0, 0, 130.81, 0, 196.0, 0,
        174.61, 0, 220.0, 0, 233.08, 0, 174.61, 0,
        130.81, 0, 196.0, 0, 174.61, 0, 174.61, 0
      ]
    },
    // Nivel 4: Circulatorio (rítmico y enérgico con pulso constante, La menor / Do)
    level4: {
      tempo: 145,
      leadWave: "square",
      melody: [
        440.0, 523.25, 659.25, 523.25, 880.0, 0, 783.99, 659.25,
        587.33, 659.25, 698.46, 659.25, 523.25, 0, 493.88, 0,
        440.0, 523.25, 659.25, 880.0, 987.77, 880.0, 783.99, 659.25,
        698.46, 659.25, 587.33, 493.88, 440.0, 0, 0, 0
      ],
      bass: [
        110.0, 110.0, 164.81, 0, 110.0, 110.0, 196.0, 0,
        146.83, 146.83, 174.61, 0, 130.81, 0, 123.47, 0,
        110.0, 110.0, 164.81, 0, 130.81, 0, 196.0, 0,
        146.83, 0, 164.81, 0, 110.0, 0, 110.0, 0
      ]
    },
    // Nivel 5: Reto Final (épico estilo jefe final 8-bits, Re menor)
    level5: {
      tempo: 136,
      leadWave: "square",
      melody: [
        587.33, 0, 698.46, 880.0, 830.61, 783.99, 698.46, 587.33,
        659.25, 0, 783.99, 987.77, 880.0, 0, 523.25, 0,
        587.33, 698.46, 880.0, 1174.66, 1046.5, 932.33, 880.0, 783.99,
        698.46, 659.25, 587.33, 554.37, 587.33, 0, 0, 0
      ],
      bass: [
        146.83, 146.83, 220.0, 146.83, 174.61, 174.61, 220.0, 174.61,
        130.81, 130.81, 196.0, 130.81, 220.0,  0, 164.81, 0,
        146.83, 146.83, 220.0, 146.83, 233.08, 0, 196.0, 0,
        174.61, 0, 220.0, 220.0, 146.83, 0, 146.83, 0
      ]
    }
  };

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
    if (Date.now() < duckUntil) return;
    const audio = ensureCtx();
    if (!audio || audio.state !== "running") return;

    const track = TRACKS[currentTrackId] || TRACKS.menu;
    const lead = track.melody[musicStep % track.melody.length];
    const bass = track.bass[musicStep % track.bass.length];

    if (lead > 0) tone(lead, 0.14, track.leadWave, 0.05, 0);
    if (bass > 0) tone(bass, 0.17, "triangle", 0.085, 0);

    musicStep = (musicStep + 1) % track.melody.length;
  }

  function restartTimer() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (!musicEnabled || muted) return;
    const track = TRACKS[currentTrackId] || TRACKS.menu;
    musicTimer = setInterval(playMusicStep, track.tempo);
  }

  function startMusic() {
    const audio = ensureCtx();
    musicEnabled = true;
    if (!musicTimer) restartTimer();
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
    setTrack(trackId) {
      if (!TRACKS[trackId]) trackId = "menu";
      if (currentTrackId === trackId && musicTimer) return;
      currentTrackId = trackId;
      musicStep = 0;
      if (musicEnabled && !muted) {
        restartTimer();
      }
    },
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
      tone(880, 0.05, "square", 0.06);
    },
    countdownBeep(isGo = false) {
      if (isGo) {
        tone(1046.5, 0.24, "square", 0.12, 0);
        tone(1318.5, 0.28, "triangle", 0.12, 0.05);
      } else {
        tone(587.33, 0.09, "square", 0.08, 0);
      }
    },
    // Fanfarria especial al acabar una fase (prueba)
    trialComplete() {
      duckUntil = Date.now() + 950;
      const notes = [
        [523.25, 0.10, 0.00],
        [659.25, 0.10, 0.10],
        [783.99, 0.10, 0.20],
        [1046.5, 0.26, 0.30],
        [783.99, 0.10, 0.48],
        [1046.5, 0.34, 0.58]
      ];
      notes.forEach(([f, d, t]) => tone(f, d, "square", 0.11, t));
      tone(261.63, 0.35, "triangle", 0.12, 0.30);
      tone(261.63, 0.40, "triangle", 0.12, 0.58);
    },
    // Gran fanfarria especial al acabar un nivel completo
    levelUp() {
      duckUntil = Date.now() + 1900;
      const lead = [
        [523.25, 0.11, 0.00],
        [659.25, 0.11, 0.11],
        [783.99, 0.11, 0.22],
        [1046.5, 0.18, 0.33],
        [880.00, 0.11, 0.54],
        [987.77, 0.11, 0.66],
        [1046.5, 0.16, 0.78],
        [1318.5, 0.22, 0.96],
        [1567.98, 0.55, 1.18]
      ];
      const bass = [
        [261.63, 0.22, 0.00],
        [196.00, 0.22, 0.33],
        [220.00, 0.22, 0.54],
        [261.63, 0.26, 0.78],
        [261.63, 0.65, 1.18]
      ];
      lead.forEach(([f, d, t]) => tone(f, d, "square", 0.12, t));
      bass.forEach(([f, d, t]) => tone(f, d, "triangle", 0.14, t));
    }
  };
})();
