/**
 * Motor principal de "Aventura de la Nutrición"
 * - Registro de usuarios y Ranking persistente en localStorage
 * - Progresión lineal por 5 niveles × 3 pruebas
 * - 4 motores de juego: Quiz con tiempo, Sopa de letras, Verdadero/Falso con tiempo, Relaciona conceptos (SVG)
 * - Efectos visuales: confeti, puntos flotantes, rachas y animaciones
 */

(() => {
  const MATCH_COLORS = ["#2ec4b6", "#ff9f1c", "#3a86ff", "#ef476f", "#8338ec", "#10b981"];
  const LANG_KEY = "nutricion_game_lang_v1";

  // Estado global de la aplicación
  const state = {
    lang: "es",
    rankingSort: "points",
    users: [],
    currentUser: null,
    selectedAvatar: "astro",
    currentLevelIdx: 0,
    currentTrialIdx: 0,
    levelScore: 0,
    levelCorrect: 0,
    levelAttempts: 0,
    streak: 0,
    activeTimer: null,
    resizeHandler: null,
    pointerUpHandler: null
  };

  function t() {
    return window.I18N[state.lang] || window.I18N.es;
  }

  function getLevels() {
    return state.lang === "en" && window.GAME_LEVELS_EN ? window.GAME_LEVELS_EN : window.GAME_LEVELS;
  }

  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "es";
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch {}
    document.documentElement.lang = state.lang;
    applyLanguageToUI();

    // Refrescar pantalla activa si corresponde
    if (!$("screen-map").hidden) {
      renderMapScreen();
    } else if (!$("screen-ranking").hidden) {
      renderRankingScreen();
    } else if (!$("screen-game").hidden) {
      renderCurrentTrial();
    } else if (!$("screen-auth").hidden) {
      initAvatarPicker();
      renderSavedUsers();
    }
  }

  function applyLanguageToUI() {
    const L = t();
    document.title = L.pageTitle;

    // Topbar
    const bt = document.querySelector(".brand-title");
    const bs = document.querySelector(".brand-sub");
    if (bt) bt.textContent = L.brandTitle;
    if (bs) bs.textContent = L.brandSub;
    const sl = document.querySelector(".score-pill .stat-label");
    if (sl) sl.textContent = L.points;
    const cl = document.querySelector("#hud-combo-pill span");
    if (cl) cl.textContent = L.streak;
    if ($("nav-levels-text")) $("nav-levels-text").textContent = L.navLevels;
    if ($("nav-ranking-text")) $("nav-ranking-text").textContent = L.navRanking;

    // Botones de idioma
    if ($("btn-lang-es")) $("btn-lang-es").classList.toggle("active", state.lang === "es");
    if ($("btn-lang-en")) $("btn-lang-en").classList.toggle("active", state.lang === "en");
    if ($("btn-lang-toggle")) {
      const flag = state.lang === "en" ? window.SVG_GRAPHICS.flags.en : window.SVG_GRAPHICS.flags.es;
      $("btn-lang-toggle").innerHTML = `${flag} <span>${state.lang === "en" ? "EN" : "ES"}</span>`;
    }

    // Splash
    if ($("splash-badge-retro")) $("splash-badge-retro").textContent = L.splashBadge;
    if ($("splash-title")) $("splash-title").textContent = L.splashTitle;
    if ($("splash-subtitle")) $("splash-subtitle").innerHTML = L.splashSubtitle;
    if ($("btn-splash-start")) $("btn-splash-start").textContent = L.splashStart;
    if ($("splash-features")) {
      $("splash-features").innerHTML = `
        <span>${L.featQuiz}</span>
        <span>${L.featWordsearch}</span>
        <span>${L.featTF}</span>
        <span>${L.featMatch}</span>
      `;
    }
    updateMusicButtons();

    // Auth
    const authH1 = document.querySelector("#screen-auth h1");
    if (authH1) authH1.textContent = L.brandTitle;
    const authSub = document.querySelector(".auth-subtitle");
    if (authSub) authSub.innerHTML = L.authSubtitle;
    const lblUser = document.querySelector('label[for="input-username"]');
    if (lblUser) lblUser.textContent = L.labelUsername;
    if ($("input-username")) $("input-username").placeholder = L.placeholderUsername;
    const lblPin = document.querySelector('label[for="input-pin"]');
    if (lblPin) lblPin.textContent = L.labelPin;
    if ($("input-pin")) $("input-pin").placeholder = L.placeholderPin;
    const authFormDivs = document.querySelectorAll("#register-form > .form-label");
    authFormDivs.forEach(el => {
      if (el.tagName === "DIV") el.textContent = L.labelAvatar;
    });
    const btnStartAuth = document.querySelector("#register-form button[type='submit']");
    if (btnStartAuth) btnStartAuth.textContent = L.btnStartAuth;
    const savedTitle = document.querySelector(".saved-users-title");
    if (savedTitle) savedTitle.textContent = L.savedUsersTitle;

    // PIN modal
    const pinSubmit = document.querySelector("#pin-modal-form button[type='submit']");
    if (pinSubmit) pinSubmit.textContent = L.pinEnter;
    if ($("btn-pin-cancel")) $("btn-pin-cancel").textContent = L.pinCancel;

    // Ready modal
    const readyTitle = document.querySelector(".ready-title");
    if (readyTitle) readyTitle.textContent = L.readyTitle;
    if ($("btn-ready-skip")) $("btn-ready-skip").textContent = L.readySkip;

    // Map
    const mapH2 = document.querySelector("#screen-map .map-header h2");
    if (mapH2) mapH2.textContent = L.mapTitle;
    const mapP = document.querySelector("#screen-map .map-header p");
    if (mapP) mapP.textContent = L.mapSubtitle;
    if ($("btn-open-ranking-from-map")) $("btn-open-ranking-from-map").textContent = L.btnViewRanking;
    if ($("btn-exit-level")) $("btn-exit-level").textContent = L.btnExitMap;

    // Complete screen labels
    const cLabels = document.querySelectorAll(".c-stat-label");
    if (cLabels.length >= 3) {
      cLabels[0].textContent = L.statLevelPts;
      cLabels[1].textContent = L.statTotalPts;
      cLabels[2].textContent = L.statAccuracy;
    }
    if ($("btn-complete-map")) $("btn-complete-map").textContent = L.btnBackMap;
    if ($("btn-complete-ranking")) $("btn-complete-ranking").textContent = L.btnViewRanking;

    // Ranking static
    const rkSub = document.querySelector("#screen-ranking .ranking-header p");
    if (rkSub) rkSub.textContent = L.rankingSub;
    if ($("btn-ranking-back")) $("btn-ranking-back").textContent = L.btnRankingBack;
    if ($("btn-sort-points")) $("btn-sort-points").textContent = L.sortByPoints;
    if ($("btn-sort-avg")) $("btn-sort-avg").textContent = L.sortByAvg;
    if ($("btn-sort-accuracy")) $("btn-sort-accuracy").textContent = L.sortByAccuracy;
    const ths = document.querySelectorAll(".ranking-table thead th");
    if (ths.length >= 8) {
      ths[0].textContent = L.thPos;
      ths[1].textContent = L.thPlayer;
      ths[2].textContent = L.thMaxLevel;
      ths[3].textContent = L.thGames;
      ths[4].textContent = L.thAvg;
      ths[5].textContent = L.thBest;
      ths[6].textContent = L.thAccuracy;
      ths[7].textContent = L.thPoints;
    }
  }

  // =========================================================================
  // PERSISTENCIA HÍBRIDA (Firebase Firestore + fallback localStorage)
  // =========================================================================
  async function loadUsers() {
    state.users = await window.StorageService.loadAllUsers();
  }

  function saveCurrentUser() {
    if (!state.currentUser) return;
    window.StorageService.saveUser(state.currentUser, state.users);
  }

  function findUser(username) {
    return state.users.find(u => u.username.toLowerCase() === username.toLowerCase());
  }

  function getAvatarSvg(avatarId) {
    const found = window.SVG_GRAPHICS.avatars.find(a => a.id === avatarId) || window.SVG_GRAPHICS.avatars[0];
    return found.svg;
  }

  // =========================================================================
  // UTILIDADES DE UI Y EFECTOS VISUALES
  // =========================================================================
  const $ = id => document.getElementById(id);

  function showScreen(screenId) {
    clearActiveTimer();
    cancelReadyModal();
    detachResizeHandler();
    document.querySelectorAll(".screen").forEach(s => (s.hidden = true));
    $(screenId).hidden = false;
    $("topbar").hidden = screenId === "screen-auth" || screenId === "screen-splash";
    if (screenId === "screen-splash" || screenId === "screen-auth" || screenId === "screen-map" || screenId === "screen-ranking") {
      window.SFX.setTrack("menu");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHUD() {
    if (!state.currentUser) return;
    $("hud-username").textContent = state.currentUser.username;
    $("hud-avatar").innerHTML = getAvatarSvg(state.currentUser.avatar);
    $("hud-score").textContent = state.currentUser.totalScore;
    if (state.streak >= 2) {
      $("hud-combo-pill").hidden = false;
      $("hud-combo").textContent = `x${Math.min(state.streak, 5)}`;
    } else {
      $("hud-combo-pill").hidden = true;
    }
  }

  function addPoints(points, x, y) {
    if (!state.currentUser || points <= 0) return;
    const mult = state.streak >= 3 ? 1.5 : state.streak === 2 ? 1.25 : 1;
    const finalPts = Math.round(points * mult);
    state.levelScore += finalPts;
    state.currentUser.totalScore += finalPts;
    saveCurrentUser();
    updateHUD();

    const pill = $("hud-score-pill");
    pill.classList.remove("bump");
    void pill.offsetWidth;
    pill.classList.add("bump");

    spawnFloatingText(`+${finalPts} pts${mult > 1 ? " 🔥" : ""}`, x, y, false);
  }

  function spawnFloatingText(text, x, y, isNegative = false) {
    const el = document.createElement("div");
    el.className = `float-score${isNegative ? " negative" : ""}`;
    el.textContent = text;
    el.style.left = `${x || window.innerWidth / 2}px`;
    el.style.top = `${y || window.innerHeight * 0.35}px`;
    $("floating-layer").appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function launchConfetti() {
    const canvas = $("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#2ec4b6", "#ff9f1c", "#ef476f", "#3a86ff", "#8338ec", "#ffbe0b"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 160,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25
    }));

    let frames = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 130) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  function clearActiveTimer() {
    if (state.activeTimer) {
      clearInterval(state.activeTimer);
      state.activeTimer = null;
    }
  }

  function detachResizeHandler() {
    if (state.resizeHandler) {
      window.removeEventListener("resize", state.resizeHandler);
      state.resizeHandler = null;
    }
    if (state.pointerUpHandler) {
      window.removeEventListener("pointerup", state.pointerUpHandler);
      state.pointerUpHandler = null;
    }
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function sampleRandom(arr, count) {
    const shuffled = shuffle(arr);
    if (!count || count >= shuffled.length) return shuffled;
    return shuffled.slice(0, count);
  }

  // =========================================================================
  // PANTALLA DE REGISTRO / LOGIN
  // =========================================================================
  function initAvatarPicker() {
    const picker = $("avatar-picker");
    const L = t();
    picker.innerHTML = "";
    window.SVG_GRAPHICS.avatars.forEach(av => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `avatar-option ${av.id === state.selectedAvatar ? "selected" : ""}`;
      btn.innerHTML = `${av.svg}<span>${(L.avatarNames && L.avatarNames[av.id]) || av.name}</span>`;
      btn.addEventListener("click", () => {
        window.SFX.click();
        state.selectedAvatar = av.id;
        picker.querySelectorAll(".avatar-option").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
      picker.appendChild(btn);
    });
  }

  function initAuthScreen() {
    $("splash-mascot").innerHTML = window.SVG_GRAPHICS.mascot;
    $("splash-floating-icons").innerHTML = Object.values(window.SVG_GRAPHICS.levelIcons)
      .map(svg => `<div class="splash-mini-icon">${svg}</div>`)
      .join("");
    $("auth-mascot").innerHTML = window.SVG_GRAPHICS.mascot;
    $("brand-icon").innerHTML = window.SVG_GRAPHICS.mascot;
    $("ranking-trophy").innerHTML = window.SVG_GRAPHICS.trophy;

    initAvatarPicker();
    renderSavedUsers();
  }

  function renderSavedUsers() {
    const realUsers = state.users.filter(u => !u.isSeed);
    const box = $("saved-users-box");
    const list = $("saved-users-list");
    if (realUsers.length === 0) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    list.innerHTML = "";
    realUsers.forEach(u => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "saved-user-btn";
      btn.innerHTML = `${getAvatarSvg(u.avatar)} <span>${u.username}</span> <small class="muted">🔒 (${u.totalScore} pts)</small>`;
      btn.addEventListener("click", () => {
        window.SFX.click();
        openPinModal(u);
      });
      list.appendChild(btn);
    });
  }

  let pendingPinUser = null;

  function openPinModal(user) {
    const L = t();
    pendingPinUser = user;
    $("pin-modal-avatar").innerHTML = getAvatarSvg(user.avatar);
    $("pin-modal-title").textContent = L.pinHello(user.username);
    $("pin-modal-desc").textContent = L.pinDesc;
    $("pin-modal-input").value = "";
    $("pin-modal-error").hidden = true;
    $("pin-overlay").hidden = false;
    setTimeout(() => $("pin-modal-input").focus(), 60);
  }

  function closePinModal() {
    pendingPinUser = null;
    $("pin-overlay").hidden = true;
  }

  function loginUser(user) {
    state.currentUser = user;
    window.StorageService.setActiveUsername(user.username);
    updateHUD();
    renderMapScreen();
  }

  // =========================================================================
  // PANTALLA DE MAPA LINEAL DE NIVELES
  // =========================================================================
  function renderMapScreen() {
    showScreen("screen-map");
    updateHUD();

    const L = t();
    const levels = getLevels();
    const unlockedUpTo = Math.min(5, (state.currentUser.maxLevel || 0) + 1);

    // 1) Dibujar barra de ruta SVG lineal (Niveles 1 -> 5)
    const svgW = 860;
    const svgH = 92;
    const xs = [70, 250, 430, 610, 790];
    let pathLines = "";
    for (let i = 0; i < 4; i++) {
      const done = (state.currentUser.completedLevels && state.currentUser.completedLevels[i + 1]);
      pathLines += `<line x1="${xs[i]}" y1="42" x2="${xs[i + 1]}" y2="42" stroke="${done ? "#10b981" : "#cbd5e1"}" stroke-width="8" stroke-linecap="round"/>`;
    }
    let nodes = "";
    levels.forEach((lv, i) => {
      const done = !!(state.currentUser.completedLevels && state.currentUser.completedLevels[lv.id]);
      const isUnlocked = lv.id <= unlockedUpTo;
      const fill = done ? "#10b981" : isUnlocked ? lv.color : "#cbd5e1";
      nodes += `
        <g>
          <circle cx="${xs[i]}" cy="42" r="22" fill="${fill}" stroke="#fff" stroke-width="4"/>
          <text x="${xs[i]}" y="48" text-anchor="middle" fill="#fff" font-weight="800" font-size="16" font-family="Arial">${done ? "✓" : lv.id}</text>
          <text x="${xs[i]}" y="82" text-anchor="middle" fill="#475569" font-weight="700" font-size="12" font-family="Arial">${L.levelWord} ${lv.id}</text>
        </g>`;
    });
    $("linear-progress-svg").innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg">${pathLines}${nodes}</svg>`;

    // 2) Tarjetas de los 5 niveles
    const grid = $("levels-grid");
    grid.innerHTML = "";
    const typeLabels = L.typeLabels;

    levels.forEach((lv, idx) => {
      const isUnlocked = lv.id <= unlockedUpTo;
      const stars = (state.currentUser.completedLevels && state.currentUser.completedLevels[lv.id]) || 0;
      const card = document.createElement("article");
      card.className = `level-card ${isUnlocked ? "unlocked" : "locked"} ${stars > 0 ? "completed" : ""}`;

      const starsHtml = [1, 2, 3].map(s => window.SVG_GRAPHICS.star(s <= stars)).join("");
      const trialsHtml = lv.trials.map(tr => `<span class="trial-pill">${typeLabels[tr.type]}</span>`).join("");

      card.innerHTML = `
        <div class="level-card-top">
          <div class="level-icon">${window.SVG_GRAPHICS.levelIcons[lv.icon]}</div>
          <div>
            <div class="level-badge-row">
              <span class="diff-pill" style="background:${lv.color}">${lv.difficulty}</span>
              <span class="muted" style="font-size:0.78rem;font-weight:700;">${L.levelWord} ${lv.id}/5</span>
            </div>
            <h3 class="level-title">${lv.title}</h3>
          </div>
        </div>
        <p class="level-desc">${lv.description}</p>
        <div class="trial-pills">${trialsHtml}</div>
        <div class="level-footer">
          <div class="stars-row">${starsHtml}</div>
          <button class="btn-primary btn-sm" ${isUnlocked ? "" : "disabled"}>
            ${!isUnlocked ? L.btnLocked : stars > 0 ? L.btnReplay : L.btnPlay}
          </button>
        </div>
      `;

      if (isUnlocked) {
        card.querySelector("button").addEventListener("click", () => {
          window.SFX.click();
          startLevel(idx);
        });
      }
      grid.appendChild(card);
    });
  }

  let readyTimer = null;

  function cancelReadyModal() {
    if (readyTimer) {
      clearInterval(readyTimer);
      readyTimer = null;
    }
    const overlay = $("ready-overlay");
    if (overlay) overlay.hidden = true;
  }

  function showReadyCountdown(trial, onStart) {
    cancelReadyModal();
    const L = t();
    const overlay = $("ready-overlay");
    const numEl = $("ready-number");
    const ringEl = $("ready-ring-fg");
    const descEl = $("ready-desc");
    const tagEl = $("ready-tag");
    const skipBtn = $("btn-ready-skip");
    const circ = 2 * Math.PI * 50;

    tagEl.textContent = trial.type === "quiz" ? L.readyQuizTag : L.readyTFTag;
    descEl.textContent = L.readyDesc(trial.title, trial.timePerQuestion);
    overlay.hidden = false;

    let count = 5;
    let started = false;

    function finishCountdown() {
      if (started) return;
      started = true;
      cancelReadyModal();
      window.SFX.countdownBeep(true);
      onStart();
    }

    function paintStep() {
      numEl.textContent = count > 0 ? count : L.readyGo;
      numEl.classList.remove("pulse");
      void numEl.offsetWidth;
      numEl.classList.add("pulse");
      const progress = (5 - Math.max(0, count)) / 5;
      ringEl.style.strokeDashoffset = `${circ * progress}`;
      if (count > 0) {
        window.SFX.countdownBeep(false);
      }
    }

    skipBtn.onclick = () => {
      window.SFX.click();
      finishCountdown();
    };

    paintStep();
    readyTimer = setInterval(() => {
      count--;
      if (count <= 0) {
        finishCountdown();
      } else {
        paintStep();
      }
    }, 1000);
  }

  function showPhaseToast(text) {
    const toast = $("phase-toast");
    $("phase-toast-text").textContent = text;
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 1500);
  }

  function animateCounter(el, targetValue, prefix = "+") {
    const duration = 900;
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${prefix}${Math.round(targetValue * eased)}`;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // =========================================================================
  // FLUJO LINEAL DE UN NIVEL (3 PRUEBAS CONSECUTIVAS)
  // =========================================================================
  function startLevel(levelIdx) {
    state.currentLevelIdx = levelIdx;
    state.currentTrialIdx = 0;
    state.levelScore = 0;
    state.levelCorrect = 0;
    state.levelAttempts = 0;
    state.streak = 0;
    updateHUD();
    showScreen("screen-game");
    const level = getLevels()[levelIdx];
    window.SFX.setTrack(`level${level.id}`);
    renderCurrentTrial();
  }

  function renderCurrentTrial() {
    clearActiveTimer();
    cancelReadyModal();
    detachResizeHandler();

    const L = t();
    const level = getLevels()[state.currentLevelIdx];
    const trial = level.trials[state.currentTrialIdx];

    $("game-level-tag").textContent = `${L.levelWord} ${level.id}: ${level.title}`;
    $("game-level-tag").style.background = level.color;
    $("game-trial-tag").textContent = L.trialOf(state.currentTrialIdx + 1, level.trials.length);

    const dots = $("game-trial-dots");
    dots.innerHTML = level.trials
      .map((_, i) => `<span class="trial-dot ${i < state.currentTrialIdx ? "done" : i === state.currentTrialIdx ? "active" : ""}"></span>`)
      .join("");

    if (trial.type === "quiz") {
      $("game-stage").innerHTML = `<div style="text-align:center;padding:60px 16px;" class="muted">${L.preparing}</div>`;
      showReadyCountdown(trial, () => renderQuizTrial(trial));
    } else if (trial.type === "truefalse") {
      $("game-stage").innerHTML = `<div style="text-align:center;padding:60px 16px;" class="muted">${L.preparing}</div>`;
      showReadyCountdown(trial, () => renderTrueFalseTrial(trial));
    } else if (trial.type === "wordsearch") {
      renderWordSearchTrial(trial);
    } else if (trial.type === "match") {
      renderMatchTrial(trial);
    }
  }

  function advanceTrial() {
    const L = t();
    const level = getLevels()[state.currentLevelIdx];
    if (state.currentTrialIdx + 1 < level.trials.length) {
      window.SFX.trialComplete();
      showPhaseToast(L.phaseDone(state.currentTrialIdx + 1));
      state.currentTrialIdx++;
      setTimeout(() => {
        renderCurrentTrial();
      }, 900);
    } else {
      finishLevel();
    }
  }

  function finishLevel() {
    clearActiveTimer();
    cancelReadyModal();
    detachResizeHandler();
    window.SFX.levelUp();
    launchConfetti();
    setTimeout(launchConfetti, 550);

    const L = t();
    const levels = getLevels();
    const level = levels[state.currentLevelIdx];
    const accuracy = state.levelAttempts > 0 ? Math.round((state.levelCorrect / state.levelAttempts) * 100) : 100;
    const stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : 1;

    // Bonus por completar el nivel
    const levelBonus = level.id * 100;
    state.levelScore += levelBonus;
    state.currentUser.totalScore += levelBonus;

    if (!state.currentUser.completedLevels) state.currentUser.completedLevels = {};
    state.currentUser.completedLevels[level.id] = Math.max(state.currentUser.completedLevels[level.id] || 0, stars);
    state.currentUser.maxLevel = Math.max(state.currentUser.maxLevel || 0, level.id);
    state.currentUser.gamesPlayed = (state.currentUser.gamesPlayed || 0) + 1;
    state.currentUser.bestLevelScore = Math.max(state.currentUser.bestLevelScore || 0, state.levelScore);
    state.currentUser.totalCorrect = (state.currentUser.totalCorrect || 0) + state.levelCorrect;
    state.currentUser.totalAttempts = (state.currentUser.totalAttempts || 0) + state.levelAttempts;
    saveCurrentUser();
    updateHUD();

    showScreen("screen-level-complete");
    $("complete-badge").innerHTML = level.id === 5 ? window.SVG_GRAPHICS.trophy : window.SVG_GRAPHICS.levelIcons[level.icon];
    $("complete-title").textContent = level.id === 5 ? L.completeAllTitle : L.completeLevelTitle(level.id);
    $("complete-subtitle").textContent = L.completeSub(levelBonus, state.currentUser.username);
    $("complete-stars").innerHTML = [1, 2, 3].map(s => window.SVG_GRAPHICS.star(s <= stars)).join("");
    animateCounter($("complete-level-points"), state.levelScore, "+");
    $("complete-total-points").textContent = state.currentUser.totalScore;
    $("complete-accuracy").textContent = `${accuracy}%`;

    const nextBtn = $("btn-next-level");
    if (state.currentLevelIdx + 1 < levels.length) {
      nextBtn.hidden = false;
      nextBtn.textContent = L.btnNextLevel(level.id + 1);
      nextBtn.onclick = () => {
        window.SFX.click();
        startLevel(state.currentLevelIdx + 1);
      };
    } else {
      nextBtn.hidden = true;
    }
  }

  // =========================================================================
  // TEMPORIZADOR SVG COMPARTIDO (QUIZ Y VERDADERO/FALSO)
  // =========================================================================
  function createTimerHtml(seconds) {
    const r = 28;
    const circ = 2 * Math.PI * r;
    return `
      <div class="timer-ring-wrap">
        <svg viewBox="0 0 68 68">
          <circle class="timer-ring-bg" cx="34" cy="34" r="${r}" />
          <circle class="timer-ring-fg" id="timer-fg" cx="34" cy="34" r="${r}"
                  stroke-dasharray="${circ}" stroke-dashoffset="0" />
        </svg>
        <div class="timer-text" id="timer-text">${seconds}s</div>
      </div>`;
  }

  function startCountdown(totalSeconds, onTimeout) {
    clearActiveTimer();
    const r = 28;
    const circ = 2 * Math.PI * r;
    let remaining = totalSeconds;
    const fg = $("timer-fg");
    const txt = $("timer-text");

    const tick = () => {
      remaining--;
      if (txt) txt.textContent = `${Math.max(0, remaining)}s`;
      if (fg) {
        const ratio = Math.max(0, remaining) / totalSeconds;
        fg.style.strokeDashoffset = `${circ * (1 - ratio)}`;
        fg.classList.remove("warn", "danger");
        if (remaining <= 5) {
          fg.classList.add("danger");
          if (remaining > 0) window.SFX.tick();
        } else if (remaining <= Math.ceil(totalSeconds * 0.45)) {
          fg.classList.add("warn");
        }
      }
      if (remaining <= 0) {
        clearActiveTimer();
        onTimeout();
      }
    };
    state.activeTimer = setInterval(tick, 1000);
    return () => remaining;
  }

  // =========================================================================
  // MOTOR 1: PREGUNTAS TIPO TEST CON TIEMPO (ALEATORIAS + OPCIONES MEZCLADAS)
  // =========================================================================
  function renderQuizTrial(trial) {
    // Selección aleatoria del banco de preguntas y mezcla aleatoria de las 4 opciones
    const roundQuestions = sampleRandom(trial.questions, trial.questionsPerRound).map(q => {
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
      const mixed = shuffle(indexed);
      return {
        ...q,
        options: mixed.map(o => o.text),
        correct: mixed.findIndex(o => o.isCorrect)
      };
    });
    let qIdx = 0;

    function showQuestion() {
      const L = t();
      const q = roundQuestions[qIdx];
      const stage = $("game-stage");
      const letters = ["A", "B", "C", "D"];

      stage.innerHTML = `
        <div class="trial-top-bar">
          <div>
            <h3>${trial.title}</h3>
            <p>${trial.instruction}</p>
          </div>
          ${createTimerHtml(trial.timePerQuestion)}
        </div>
        <div class="q-counter">${L.questionOf(qIdx + 1, roundQuestions.length)}</div>
        <p class="q-prompt">${q.question}</p>
        <div class="options-grid" id="quiz-options">
          ${q.options
            .map(
              (opt, i) => `
            <button class="option-btn" data-idx="${i}">
              <span class="option-letter">${letters[i]}</span>
              <span>${opt}</span>
            </button>`
            )
            .join("")}
        </div>
        <div id="quiz-feedback"></div>
      `;

      let answered = false;
      const getRemaining = startCountdown(trial.timePerQuestion, () => {
        if (!answered) handleAnswer(-1, null);
      });

      function handleAnswer(chosenIdx, btnEl) {
        if (answered) return;
        answered = true;
        clearActiveTimer();
        state.levelAttempts++;

        const btns = stage.querySelectorAll(".option-btn");
        btns.forEach(b => (b.disabled = true));
        btns[q.correct].classList.add("correct");

        const isCorrect = chosenIdx === q.correct;
        if (isCorrect) {
          state.levelCorrect++;
          state.streak++;
          window.SFX.correct();
          const speedBonus = Math.max(0, getRemaining()) * 5;
          const rect = btnEl ? btnEl.getBoundingClientRect() : null;
          addPoints(trial.pointsPerCorrect + speedBonus, rect ? rect.left + rect.width / 2 : null, rect ? rect.top : null);
        } else {
          state.streak = 0;
          updateHUD();
          window.SFX.wrong();
          if (btnEl) {
            btnEl.classList.add("wrong", "shake");
          }
        }

        const fb = $("quiz-feedback");
        fb.innerHTML = `
          <div class="feedback-banner ${isCorrect ? "ok" : "bad"}">
            <div>
              <strong>${isCorrect ? L.fbCorrect : chosenIdx === -1 ? L.fbTimeout : L.fbAlmost}</strong>
              <div>${q.explanation}</div>
            </div>
            <button class="btn-primary btn-sm" id="btn-quiz-next">
              ${qIdx + 1 < roundQuestions.length ? L.btnNext : L.btnContinue}
            </button>
          </div>
        `;
        $("btn-quiz-next").addEventListener("click", () => {
          window.SFX.click();
          if (qIdx + 1 < roundQuestions.length) {
            qIdx++;
            showQuestion();
          } else {
            advanceTrial();
          }
        });
      }

      stage.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.idx), btn));
      });
    }

    showQuestion();
  }

  // =========================================================================
  // MOTOR 3: VERDADERO O FALSO CON TIEMPO (ALEATORIO)
  // =========================================================================
  function renderTrueFalseTrial(trial) {
    const roundQuestions = sampleRandom(trial.questions, trial.questionsPerRound);
    let qIdx = 0;

    function showStatement() {
      const L = t();
      const q = roundQuestions[qIdx];
      const stage = $("game-stage");

      stage.innerHTML = `
        <div class="trial-top-bar">
          <div>
            <h3>${trial.title}</h3>
            <p>${trial.instruction}</p>
          </div>
          ${createTimerHtml(trial.timePerQuestion)}
        </div>
        <div class="q-counter">${L.statementOf(qIdx + 1, roundQuestions.length)}</div>
        <p class="q-prompt" style="text-align:center;max-width:680px;margin:10px auto 26px;">“${q.statement}”</p>
        <div class="tf-grid">
          <button class="tf-btn true-btn" data-val="true">${L.btnTrue}</button>
          <button class="tf-btn false-btn" data-val="false">${L.btnFalse}</button>
        </div>
        <div id="tf-feedback"></div>
      `;

      let answered = false;
      const getRemaining = startCountdown(trial.timePerQuestion, () => {
        if (!answered) handleTF(null, null);
      });

      function handleTF(choice, btnEl) {
        if (answered) return;
        answered = true;
        clearActiveTimer();
        state.levelAttempts++;

        const btns = stage.querySelectorAll(".tf-btn");
        btns.forEach(b => (b.disabled = true));
        const correctBtn = stage.querySelector(`.tf-btn[data-val="${q.answer}"]`);
        correctBtn.classList.add("correct");

        const isCorrect = choice === q.answer;
        if (isCorrect) {
          state.levelCorrect++;
          state.streak++;
          window.SFX.correct();
          const speedBonus = Math.max(0, getRemaining()) * 5;
          const rect = btnEl ? btnEl.getBoundingClientRect() : null;
          addPoints(trial.pointsPerCorrect + speedBonus, rect ? rect.left + rect.width / 2 : null, rect ? rect.top : null);
        } else {
          state.streak = 0;
          updateHUD();
          window.SFX.wrong();
          if (btnEl) btnEl.classList.add("wrong", "shake");
        }

        $("tf-feedback").innerHTML = `
          <div class="feedback-banner ${isCorrect ? "ok" : "bad"}">
            <div>
              <strong>${isCorrect ? L.fbExact : choice === null ? L.fbTimeout : L.fbOops}</strong>
              <div>${q.explanation}</div>
            </div>
            <button class="btn-primary btn-sm" id="btn-tf-next">
              ${qIdx + 1 < roundQuestions.length ? L.btnNext : L.btnContinue}
            </button>
          </div>
        `;
        $("btn-tf-next").addEventListener("click", () => {
          window.SFX.click();
          if (qIdx + 1 < roundQuestions.length) {
            qIdx++;
            showStatement();
          } else {
            advanceTrial();
          }
        });
      }

      stage.querySelectorAll(".tf-btn").forEach(btn => {
        btn.addEventListener("click", () => handleTF(btn.dataset.val === "true", btn));
      });
    }

    showStatement();
  }

  // =========================================================================
  // MOTOR 2: SOPA DE LETRAS (HORIZONTALES, VERTICALES, DIAGONALES Y CRUCES)
  // =========================================================================
  function generateWordSearch(size, words, allowDiagonal, allowReverse) {
    const grid = Array.from({ length: size }, () => Array(size).fill(""));
    const baseDirs = [
      [0, 1], // horizontal derecha
      [1, 0]  // vertical abajo
    ];
    const diagDirs = [
      [1, 1],  // diagonal abajo-derecha
      [1, -1]  // diagonal abajo-izquierda
    ];
    const dirs = [...baseDirs];
    if (allowDiagonal !== false) dirs.push(...diagDirs);
    if (allowReverse) {
      dirs.push([0, -1], [-1, 0]);
      if (allowDiagonal !== false) dirs.push([-1, -1], [-1, 1]);
    }

    const sorted = [...words].sort((a, b) => b.word.length - a.word.length);
    const placements = [];
    let hasHorizontal = false;
    let hasDiagonal = false;

    for (const item of sorted) {
      const w = item.word.toUpperCase();
      let bestCandidate = null;
      let bestScore = -1;

      // Evaluar múltiples posiciones válidas y priorizar cruces + variedad horizontal/diagonal
      for (let tries = 0; tries < 320; tries++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * size);
        const c0 = Math.floor(Math.random() * size);
        const rEnd = r0 + dr * (w.length - 1);
        const cEnd = c0 + dc * (w.length - 1);
        if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

        let ok = true;
        let crossings = 0;
        for (let k = 0; k < w.length; k++) {
          const ch = grid[r0 + dr * k][c0 + dc * k];
          if (ch !== "" && ch !== w[k]) {
            ok = false;
            break;
          }
          if (ch === w[k]) crossings++;
        }
        if (!ok) continue;

        const isDiag = dr !== 0 && dc !== 0;
        const isHoriz = dr === 0 && dc !== 0;
        let score = Math.random() * 2;
        // Gran prioridad a palabras que se cruzan compartiendo una letra
        score += crossings * 25;
        // Garantizar variedad: premiar diagonal si aún no hay y horizontal si aún no hay
        if (isDiag && !hasDiagonal) score += 12;
        if (isHoriz && !hasHorizontal) score += 10;

        if (score > bestScore) {
          bestScore = score;
          bestCandidate = { r0, c0, dr, dc, isDiag, isHoriz };
        }
      }

      if (bestCandidate) {
        const { r0, c0, dr, dc, isDiag, isHoriz } = bestCandidate;
        const cells = [];
        for (let k = 0; k < w.length; k++) {
          const rr = r0 + dr * k;
          const cc = c0 + dc * k;
          grid[rr][cc] = w[k];
          cells.push([rr, cc]);
        }
        if (isDiag) hasDiagonal = true;
        if (isHoriz) hasHorizontal = true;
        placements.push({ word: w, cells });
      }
    }

    const alphabet = state.lang === "en" ? "ABCDEEFGHIIJLMNOOPQRSTUVZ" : "ABCDEEFGHIIJLMNÑNOOPQRSTUVZ";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === "") {
          grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }
    return { grid, placements };
  }

  function renderWordSearchTrial(trial) {
    const size = trial.gridSize;
    const roundWords = sampleRandom(trial.words, trial.wordsPerRound);
    const { grid } = generateWordSearch(size, roundWords, trial.allowDiagonal, trial.allowReverse);
    const foundWords = new Set();
    const foundLines = []; // { r1, c1, r2, c2, color }
    let dragStart = null;
    let dragEnd = null;
    let isPointerDown = false;

    const stage = $("game-stage");
    stage.innerHTML = `
      <div class="trial-top-bar">
        <div>
          <h3>${trial.title}</h3>
          <p><strong>${trial.question}</strong></p>
        </div>
        <div class="stat-pill score-pill">
          <span id="ws-progress">0 / ${roundWords.length}</span>
        </div>
      </div>

      <div class="ws-layout">
        <div class="ws-board-wrap" id="ws-board-wrap">
          <svg class="ws-svg-overlay" id="ws-svg"></svg>
          <div class="ws-grid" id="ws-grid" style="grid-template-columns: repeat(${size}, 1fr);"></div>
        </div>

        <aside class="ws-sidebar">
          <h4>${t().wsWordsTitle}</h4>
          <div class="ws-word-list" id="ws-word-list"></div>
          <p class="ws-help">${t().wsHelp}</p>
          <div id="ws-done-action" style="margin-top:14px;" hidden>
            <button class="btn-primary" style="width:100%;" id="btn-ws-continue">${t().wsAllFound}</button>
          </div>
        </aside>
      </div>
    `;

    const gridEl = $("ws-grid");
    const svgEl = $("ws-svg");
    const wordListEl = $("ws-word-list");

    // Pintar celdas
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = document.createElement("div");
        cell.className = "ws-cell";
        cell.dataset.r = r;
        cell.dataset.c = c;
        cell.textContent = grid[r][c];
        gridEl.appendChild(cell);
      }
    }

    function renderWordList() {
      wordListEl.innerHTML = roundWords
        .map(w => {
          const isFound = foundWords.has(w.word);
          const masked = isFound ? w.word : `${w.word[0]}${" _".repeat(w.word.length - 1)} (${w.word.length})`;
          return `
            <div class="ws-word-item ${isFound ? "found" : ""}">
              <div class="ws-word-title">
                <span>${masked}</span>
                <span>${isFound ? "✅" : "🔎"}</span>
              </div>
              <div class="ws-word-hint">${w.hint}</div>
            </div>`;
        })
        .join("");
      $("ws-progress").textContent = `${foundWords.size} / ${roundWords.length}`;
    }
    renderWordList();

    function getLineCells(start, end) {
      if (!start || !end) return [];
      const dr = end.r - start.r;
      const dc = end.c - start.c;
      const steps = Math.max(Math.abs(dr), Math.abs(dc));
      if (steps === 0) return [[start.r, start.c]];
      // Debe ser horizontal, vertical o diagonal exacta de 45°
      if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return [];
      const sr = dr === 0 ? 0 : dr / Math.abs(dr);
      const sc = dc === 0 ? 0 : dc / Math.abs(dc);
      const cells = [];
      for (let i = 0; i <= steps; i++) {
        cells.push([start.r + sr * i, start.c + sc * i]);
      }
      return cells;
    }

    function cellCenter(r, c) {
      const wrapRect = $("ws-board-wrap").getBoundingClientRect();
      const cell = gridEl.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`);
      const rect = cell.getBoundingClientRect();
      return {
        x: rect.left - wrapRect.left + rect.width / 2,
        y: rect.top - wrapRect.top + rect.height / 2,
        w: rect.width
      };
    }

    function redrawSvg() {
      const wrapRect = $("ws-board-wrap").getBoundingClientRect();
      svgEl.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
      let linesSvg = "";
      foundLines.forEach(l => {
        const p1 = cellCenter(l.r1, l.c1);
        const p2 = cellCenter(l.r2, l.c2);
        linesSvg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${l.color}" stroke-width="${p1.w * 0.72}" stroke-linecap="round" opacity="0.35" />`;
      });
      if (dragStart && dragEnd) {
        const cells = getLineCells(dragStart, dragEnd);
        if (cells.length > 0) {
          const p1 = cellCenter(dragStart.r, dragStart.c);
          const p2 = cellCenter(dragEnd.r, dragEnd.c);
          linesSvg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#3a86ff" stroke-width="${p1.w * 0.72}" stroke-linecap="round" opacity="0.32" />`;
        }
      }
      svgEl.innerHTML = linesSvg;
    }

    function highlightSelection() {
      gridEl.querySelectorAll(".ws-cell.selecting").forEach(el => el.classList.remove("selecting"));
      const cells = getLineCells(dragStart, dragEnd);
      cells.forEach(([r, c]) => {
        const el = gridEl.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`);
        if (el) el.classList.add("selecting");
      });
      redrawSvg();
    }

    function checkSelection(start, end) {
      const cells = getLineCells(start, end);
      if (cells.length < 2) return false;
      const forward = cells.map(([r, c]) => grid[r][c]).join("");
      const backward = [...forward].reverse().join("");
      const target = roundWords.find(w => !foundWords.has(w.word) && (w.word === forward || w.word === backward));
      if (target) {
        foundWords.add(target.word);
        state.levelCorrect++;
        state.levelAttempts++;
        state.streak++;
        window.SFX.correct();

        const color = MATCH_COLORS[(foundWords.size - 1) % MATCH_COLORS.length];
        foundLines.push({ r1: start.r, c1: start.c, r2: end.r, c2: end.c, color });
        cells.forEach(([r, c]) => {
          const el = gridEl.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`);
          if (el) el.classList.add("found");
        });

        const mid = cells[Math.floor(cells.length / 2)];
        const midEl = gridEl.querySelector(`.ws-cell[data-r="${mid[0]}"][data-c="${mid[1]}"]`);
        const rect = midEl.getBoundingClientRect();
        addPoints(trial.pointsPerWord, rect.left + rect.width / 2, rect.top);
        renderWordList();

        if (foundWords.size === roundWords.length) {
          $("ws-done-action").hidden = false;
          $("btn-ws-continue").onclick = () => {
            window.SFX.click();
            advanceTrial();
          };
        }
        return true;
      }
      return false;
    }

    function cellFromEvent(e) {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target && target.classList.contains("ws-cell")) {
        return { r: Number(target.dataset.r), c: Number(target.dataset.c) };
      }
      return null;
    }

    let clickAnchor = null;

    gridEl.addEventListener("pointerdown", e => {
      const pos = cellFromEvent(e);
      if (!pos) return;
      isPointerDown = true;
      dragStart = pos;
      dragEnd = pos;
      highlightSelection();
    });

    gridEl.addEventListener("pointermove", e => {
      if (!isPointerDown) return;
      const pos = cellFromEvent(e);
      if (!pos) return;
      dragEnd = pos;
      highlightSelection();
    });

    state.pointerUpHandler = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      if (dragStart && dragEnd && (dragStart.r !== dragEnd.r || dragStart.c !== dragEnd.c)) {
        checkSelection(dragStart, dragEnd);
        clickAnchor = null;
      } else if (dragStart) {
        // Modo clic-origen -> clic-destino
        if (!clickAnchor) {
          clickAnchor = dragStart;
          dragEnd = dragStart;
          highlightSelection();
          return;
        } else {
          checkSelection(clickAnchor, dragStart);
          clickAnchor = null;
        }
      }
      dragStart = null;
      dragEnd = null;
      highlightSelection();
    };
    window.addEventListener("pointerup", state.pointerUpHandler);

    state.resizeHandler = redrawSvg;
    window.addEventListener("resize", redrawSvg);
    setTimeout(redrawSvg, 60);
  }

  // =========================================================================
  // MOTOR 4: RELACIONA CONCEPTOS (ALEATORIO + LÍNEAS CURVAS SVG)
  // =========================================================================
  function renderMatchTrial(trial) {
    const roundPairs = sampleRandom(trial.pairs, trial.pairsPerRound);
    const leftItems = shuffle(roundPairs.map((p, i) => ({ id: i, text: p.left })));
    const rightItems = shuffle(roundPairs.map((p, i) => ({ id: i, text: p.right })));
    const matched = new Map(); // pairId -> color
    let selectedLeft = null;

    const stage = $("game-stage");
    stage.innerHTML = `
      <div class="trial-top-bar">
        <div>
          <h3>${trial.title}</h3>
          <p>${trial.instruction}</p>
        </div>
        <div class="stat-pill score-pill">
          <span id="match-progress">0 / ${roundPairs.length}</span>
        </div>
      </div>

      <div class="match-arena" id="match-arena">
        <svg class="match-svg" id="match-svg"></svg>
        <div class="match-col left" id="match-left">
          ${leftItems
            .map(
              item => `
            <div class="match-card" data-id="${item.id}">
              <span>${item.text}</span>
              <span class="anchor-dot"></span>
            </div>`
            )
            .join("")}
        </div>
        <div class="match-col right" id="match-right">
          ${rightItems
            .map(
              item => `
            <div class="match-card" data-id="${item.id}">
              <span class="anchor-dot"></span>
              <span>${item.text}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div id="match-done" style="margin-top:20px;text-align:center;" hidden>
        <button class="btn-primary btn-lg" id="btn-match-continue">${t().matchDone}</button>
      </div>
    `;

    const arena = $("match-arena");
    const svg = $("match-svg");

    function redrawConnections() {
      const aRect = arena.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${aRect.width} ${aRect.height}`);
      let paths = "";
      matched.forEach((color, id) => {
        const lDot = arena.querySelector(`.match-col.left .match-card[data-id="${id}"] .anchor-dot`);
        const rDot = arena.querySelector(`.match-col.right .match-card[data-id="${id}"] .anchor-dot`);
        if (!lDot || !rDot) return;
        const lr = lDot.getBoundingClientRect();
        const rr = rDot.getBoundingClientRect();
        const x1 = lr.left - aRect.left + lr.width / 2;
        const y1 = lr.top - aRect.top + lr.height / 2;
        const x2 = rr.left - aRect.left + rr.width / 2;
        const y2 = rr.top - aRect.top + rr.height / 2;
        const cx = (x1 + x2) / 2;
        paths += `<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
      });
      svg.innerHTML = paths;
    }

    arena.querySelectorAll(".match-col.left .match-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = Number(card.dataset.id);
        if (matched.has(id)) return;
        window.SFX.click();
        arena.querySelectorAll(".match-col.left .match-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        selectedLeft = id;
      });
    });

    arena.querySelectorAll(".match-col.right .match-card").forEach(card => {
      card.addEventListener("click", () => {
        const rightId = Number(card.dataset.id);
        if (matched.has(rightId) || selectedLeft === null) return;

        state.levelAttempts++;
        const leftCard = arena.querySelector(`.match-col.left .match-card[data-id="${selectedLeft}"]`);

        if (rightId === selectedLeft) {
          const color = MATCH_COLORS[matched.size % MATCH_COLORS.length];
          matched.set(rightId, color);
          state.levelCorrect++;
          state.streak++;
          window.SFX.correct();

          leftCard.classList.remove("selected");
          leftCard.classList.add("matched");
          card.classList.add("matched");
          leftCard.style.borderColor = color;
          card.style.borderColor = color;

          const rect = card.getBoundingClientRect();
          addPoints(trial.pointsPerPair, rect.left + rect.width / 2, rect.top);
          $("match-progress").textContent = `${matched.size} / ${roundPairs.length}`;
          selectedLeft = null;
          redrawConnections();

          if (matched.size === roundPairs.length) {
            $("match-done").hidden = false;
            $("btn-match-continue").onclick = () => {
              window.SFX.click();
              advanceTrial();
            };
          }
        } else {
          state.streak = 0;
          updateHUD();
          window.SFX.wrong();
          card.classList.add("wrong-flash");
          leftCard.classList.add("wrong-flash");
          setTimeout(() => {
            card.classList.remove("wrong-flash");
            leftCard.classList.remove("wrong-flash", "selected");
            selectedLeft = null;
          }, 420);
        }
      });
    });

    state.resizeHandler = redrawConnections;
    window.addEventListener("resize", redrawConnections);
  }

  // =========================================================================
  // PANTALLA DE RANKING DE PUNTOS (ONLINE FIREBASE O LOCAL)
  // =========================================================================
  function computePlayerStats(u) {
    const completed = u.completedLevels || {};
    const totalStars = Object.values(completed).reduce((acc, s) => acc + (Number(s) || 0), 0);
    const gamesPlayed = Math.max(u.gamesPlayed || 0, Object.keys(completed).length);
    const avgScore = gamesPlayed > 0 ? Math.round((u.totalScore || 0) / gamesPlayed) : 0;
    const bestLevelScore = u.bestLevelScore || 0;
    const hasAcc = (u.totalAttempts || 0) > 0;
    const accuracy = hasAcc ? Math.round(((u.totalCorrect || 0) / u.totalAttempts) * 100) : null;
    return { totalStars, gamesPlayed, avgScore, bestLevelScore, accuracy };
  }

  function paintRankingTable() {
    const L = t();
    const enriched = state.users.map(u => ({ user: u, stats: computePlayerStats(u) }));

    // Ordenar según criterio activo
    const byPoints = [...enriched].sort((a, b) => (b.user.totalScore || 0) - (a.user.totalScore || 0));
    const sorted = [...enriched].sort((a, b) => {
      if (state.rankingSort === "avg") {
        return b.stats.avgScore - a.stats.avgScore || (b.user.totalScore || 0) - (a.user.totalScore || 0);
      }
      if (state.rankingSort === "accuracy") {
        const aa = a.stats.accuracy === null ? -1 : a.stats.accuracy;
        const ba = b.stats.accuracy === null ? -1 : b.stats.accuracy;
        return ba - aa || (b.user.totalScore || 0) - (a.user.totalScore || 0);
      }
      return (b.user.totalScore || 0) - (a.user.totalScore || 0);
    });

    // Actualizar pills de ordenación
    document.querySelectorAll("#ranking-sort-bar .sort-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.sort === state.rankingSort);
    });

    const summaryEl = $("ranking-my-summary");
    const podium = $("ranking-podium");
    const tbody = $("ranking-tbody");

    if (sorted.length === 0) {
      summaryEl.hidden = true;
      podium.innerHTML = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:18px 0;">${L.rankingEmpty}</div>`;
      tbody.innerHTML = "";
      return;
    }

    // Resumen personal del jugador conectado
    if (state.currentUser) {
      const myRankIdx = byPoints.findIndex(item => item.user.username === state.currentUser.username);
      const myItem = myRankIdx >= 0 ? byPoints[myRankIdx] : null;
      if (myItem) {
        summaryEl.hidden = false;
        summaryEl.innerHTML = `
          <div class="summary-stat-box"><span>${L.mySummaryPos}</span><strong>#${myRankIdx + 1} / ${byPoints.length}</strong></div>
          <div class="summary-stat-box"><span>${L.mySummaryGames}</span><strong>${myItem.stats.gamesPlayed}</strong></div>
          <div class="summary-stat-box"><span>${L.mySummaryAvg}</span><strong>${myItem.stats.avgScore} pts</strong></div>
          <div class="summary-stat-box"><span>${L.mySummaryAcc}</span><strong>${myItem.stats.accuracy !== null ? `${myItem.stats.accuracy}%` : "—"}</strong></div>
        `;
      } else {
        summaryEl.hidden = true;
      }
    } else {
      summaryEl.hidden = true;
    }

    // Podio Top 3 (siempre por puntos totales, orden visual: 2º, 1º, 3º)
    const top3 = [byPoints[1], byPoints[0], byPoints[2]].filter(Boolean);
    podium.innerHTML = "";
    top3.forEach(item => {
      const rank = byPoints.indexOf(item) + 1;
      const { user: player, stats } = item;
      const slot = document.createElement("div");
      slot.className = `podium-slot ${rank === 1 ? "first" : ""}`;
      slot.innerHTML = `
        <div>${window.SVG_GRAPHICS.medal(rank)}</div>
        <div class="podium-avatar">${getAvatarSvg(player.avatar)}</div>
        <div class="podium-name">${player.username}</div>
        <div class="podium-score">${player.totalScore} pts</div>
        <div class="muted" style="font-size:0.78rem;">⭐ ${stats.totalStars}/15 · ${L.avgShort(stats.avgScore)}</div>
      `;
      podium.appendChild(slot);
    });

    // Tabla detallada
    tbody.innerHTML = sorted
      .map(({ user: u, stats }, idx) => {
        const isMe = state.currentUser && u.username === state.currentUser.username;
        const accHtml =
          stats.accuracy === null
            ? `<span class="muted">—</span>`
            : `<span class="acc-pill ${stats.accuracy >= 85 ? "" : stats.accuracy >= 60 ? "mid" : "low"}">${stats.accuracy}%</span>`;
        const bestHtml = stats.bestLevelScore > 0 ? `${stats.bestLevelScore} pts` : `<span class="muted">—</span>`;
        return `
          <tr class="${isMe ? "me" : ""}">
            <td>${window.SVG_GRAPHICS.medal(idx + 1)}</td>
            <td>
              <div class="rank-player-cell">
                ${getAvatarSvg(u.avatar)}
                <span>${u.username} ${isMe ? L.youTag : ""}</span>
              </div>
            </td>
            <td>${L.levelWord} ${u.maxLevel || 0}/5 · ⭐ ${stats.totalStars}</td>
            <td>${stats.gamesPlayed}</td>
            <td>${stats.avgScore} pts</td>
            <td>${bestHtml}</td>
            <td>${accHtml}</td>
            <td><strong>${u.totalScore} pts</strong></td>
          </tr>`;
      })
      .join("");
  }

  async function renderRankingScreen() {
    showScreen("screen-ranking");
    await loadUsers();

    const L = t();
    const rkH2 = document.querySelector("#screen-ranking .ranking-header h2");
    if (rkH2) {
      rkH2.innerHTML = `${L.rankingTitle} <span class="mode-badge ${window.StorageService.isOnline() ? "online" : ""}" id="ranking-mode-badge">${window.StorageService.isOnline() ? L.modeOnline : L.modeLocal}</span>`;
    }

    paintRankingTable();
  }

  // =========================================================================
  // EVENTOS GLOBALES E INICIO
  // =========================================================================
  function updateMusicButtons() {
    const L = t();
    const playing = window.SFX.isMusicPlaying();
    const splashBtn = $("btn-splash-music");
    const topBtn = $("btn-toggle-music");
    if (splashBtn) splashBtn.textContent = playing ? L.musicOn : L.musicOff;
    if (topBtn) topBtn.textContent = playing ? "🎵" : "🔇";
  }

  function bindEvents() {
    // Selector de idioma (Splash + barra superior)
    $("btn-lang-es").addEventListener("click", () => {
      window.SFX.click();
      setLanguage("es");
    });
    $("btn-lang-en").addEventListener("click", () => {
      window.SFX.click();
      setLanguage("en");
    });
    $("btn-lang-toggle").addEventListener("click", () => {
      window.SFX.click();
      setLanguage(state.lang === "es" ? "en" : "es");
    });
    // Desbloquear audio 8-bits automáticamente en el primer gesto del usuario (clic, toque o tecla)
    const unlockOnce = e => {
      if (e.target && e.target.closest && (e.target.closest("#btn-splash-music") || e.target.closest("#btn-toggle-music") || e.target.closest("#btn-toggle-sound"))) {
        return;
      }
      window.SFX.unlock(() => {
        updateMusicButtons();
      });
    };
    ["pointerdown", "keydown", "touchstart"].forEach(evt => {
      document.addEventListener(evt, unlockOnce, { once: true });
    });

    // Pantalla de inicio (Splash) + arranque música 8-bits
    $("btn-splash-start").addEventListener("click", () => {
      window.SFX.unlock(() => {
        window.SFX.click();
        updateMusicButtons();
      });
      showScreen("screen-auth");
    });

    $("btn-splash-music").addEventListener("click", () => {
      window.SFX.toggleMusic();
      setTimeout(updateMusicButtons, 80);
    });

    $("btn-toggle-music").addEventListener("click", () => {
      window.SFX.toggleMusic();
      setTimeout(updateMusicButtons, 80);
    });

    // Solo permitir dígitos en los campos de PIN
    ["input-pin", "pin-modal-input"].forEach(id => {
      $(id).addEventListener("input", e => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
      });
    });

    // Modal de PIN para perfiles guardados
    $("btn-pin-cancel").addEventListener("click", () => {
      window.SFX.click();
      closePinModal();
    });

    $("pin-modal-form").addEventListener("submit", e => {
      e.preventDefault();
      if (!pendingPinUser) return;
      const entered = $("pin-modal-input").value.trim();
      const expected = pendingPinUser.pin || "";
      if (expected && entered !== expected) {
        window.SFX.wrong();
        const errEl = $("pin-modal-error");
        errEl.textContent = t().pinErrWrong;
        errEl.hidden = false;
        $("pin-modal-input").value = "";
        $("pin-modal-input").classList.remove("shake");
        void $("pin-modal-input").offsetWidth;
        $("pin-modal-input").classList.add("shake");
        $("pin-modal-input").focus();
        return;
      }
      // Si por alguna razón un usuario antiguo no tenía PIN, se guarda este
      if (!expected && /^\d{4}$/.test(entered)) {
        pendingPinUser.pin = entered;
        state.currentUser = pendingPinUser;
        saveCurrentUser();
      }
      window.SFX.correct();
      const targetUser = pendingPinUser;
      closePinModal();
      loginUser(targetUser);
    });

    $("register-form").addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("input-username").value.trim();
      const pin = $("input-pin").value.trim();
      const errEl = $("auth-pin-error");
      errEl.hidden = true;

      if (!name) return;
      if (!/^\d{4}$/.test(pin)) {
        window.SFX.wrong();
        errEl.textContent = t().pinErr4;
        errEl.hidden = false;
        return;
      }

      // Refrescar lista online por si el usuario ya existe en otro dispositivo
      await loadUsers();
      let user = findUser(name);

      if (!user) {
        window.SFX.click();
        user = {
          username: name,
          avatar: state.selectedAvatar,
          pin,
          totalScore: 0,
          maxLevel: 0,
          completedLevels: {},
          isSeed: false
        };
        state.users.push(user);
      } else {
        // Usuario existente: comprobar PIN
        if (user.pin && user.pin !== pin) {
          window.SFX.wrong();
          errEl.textContent = t().pinErrUser(user.username);
          errEl.hidden = false;
          $("input-pin").value = "";
          $("input-pin").classList.remove("shake");
          void $("input-pin").offsetWidth;
          $("input-pin").classList.add("shake");
          return;
        }
        if (!user.pin) user.pin = pin;
        user.avatar = state.selectedAvatar;
        window.SFX.correct();
      }

      $("input-pin").value = "";
      state.currentUser = user;
      saveCurrentUser();
      loginUser(user);
    });

    $("btn-home-brand").addEventListener("click", () => {
      window.SFX.click();
      renderMapScreen();
    });
    $("btn-nav-map").addEventListener("click", () => {
      window.SFX.click();
      renderMapScreen();
    });
    $("btn-nav-ranking").addEventListener("click", () => {
      window.SFX.click();
      renderRankingScreen();
    });
    $("btn-open-ranking-from-map").addEventListener("click", () => {
      window.SFX.click();
      renderRankingScreen();
    });
    $("btn-ranking-back").addEventListener("click", () => {
      window.SFX.click();
      renderMapScreen();
    });
    document.querySelectorAll("#ranking-sort-bar .sort-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        window.SFX.click();
        state.rankingSort = btn.dataset.sort;
        paintRankingTable();
      });
    });
    $("btn-exit-level").addEventListener("click", () => {
      window.SFX.click();
      renderMapScreen();
    });
    $("btn-complete-map").addEventListener("click", () => {
      window.SFX.click();
      renderMapScreen();
    });
    $("btn-complete-ranking").addEventListener("click", () => {
      window.SFX.click();
      renderRankingScreen();
    });
    $("btn-switch-user").addEventListener("click", () => {
      window.SFX.click();
      renderSavedUsers();
      showScreen("screen-auth");
    });
    $("btn-toggle-sound").addEventListener("click", () => {
      const muted = window.SFX.toggleMute();
      $("btn-toggle-sound").textContent = muted ? "🔇" : "🔊";
      updateMusicButtons();
    });
  }

  async function bootstrap() {
    try {
      const savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "es") state.lang = savedLang;
    } catch {}
    document.documentElement.lang = state.lang;

    window.StorageService.init();
    await loadUsers();
    initAuthScreen();
    bindEvents();
    applyLanguageToUI();

    // Mostrar pantalla de inicio con música 8-bits
    showScreen("screen-splash");
    // Intentar reproducir música 8-bits si el navegador permite autoplay
    window.SFX.startMusic();
    updateMusicButtons();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
