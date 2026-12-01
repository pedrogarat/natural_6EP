/**
 * Capa de almacenamiento híbrida:
 * - Si Firebase está activado en config/firebase-config.js, sincroniza usuarios y ranking
 *   en Firestore (ranking global online válido para GitHub Pages).
 * - Si no está configurado o falla la conexión, usa localStorage sin interrumpir el juego.
 */
window.StorageService = (() => {
  const STORAGE_KEY = "nutricion_game_users_v2";
  const ACTIVE_USER_KEY = "nutricion_game_active_user_v2";
  const DEFAULT_PINS = {
    martita: "0000",
    fati: "1111"
  };

  let db = null;
  let online = false;

  function normalizeUserPin(user) {
    if (!user) return user;
    if (!user.pin) {
      const key = (user.username || "").trim().toLowerCase();
      if (DEFAULT_PINS[key]) {
        user.pin = DEFAULT_PINS[key];
      }
    }
    const completedCount = Object.keys(user.completedLevels || {}).length;
    if (typeof user.gamesPlayed !== "number") {
      user.gamesPlayed = completedCount;
    }
    if (typeof user.bestLevelScore !== "number") {
      user.bestLevelScore = 0;
    }
    if (typeof user.totalCorrect !== "number") {
      user.totalCorrect = 0;
    }
    if (typeof user.totalAttempts !== "number") {
      user.totalAttempts = 0;
    }
    return user;
  }

  function initFirebaseIfEnabled() {
    const cfg = window.FIREBASE_CONFIG;
    if (!cfg || !cfg.enabled || !window.firebase) return false;
    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(cfg);
      }
      db = window.firebase.firestore();
      online = true;
      return true;
    } catch (err) {
      console.warn("No se pudo iniciar Firebase, usando modo local:", err);
      online = false;
      return false;
    }
  }

  function loadLocalUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
      return [];
    } catch {
      return [];
    }
  }

  function saveLocalUsers(users) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch {}
  }

  function docId(username) {
    return username.trim().toLowerCase().replace(/[^a-z0-9áéíóúñ_-]/gi, "_");
  }

  return {
    init() {
      initFirebaseIfEnabled();
      return online;
    },

    isOnline() {
      return online;
    },

    setActiveUsername(username) {
      try {
        localStorage.setItem(ACTIVE_USER_KEY, username);
      } catch {}
    },

    getActiveUsername() {
      try {
        return localStorage.getItem(ACTIVE_USER_KEY);
      } catch {
        return null;
      }
    },

    async loadAllUsers() {
      const local = loadLocalUsers().map(normalizeUserPin);
      if (!online || !db) return local;
      try {
        const snap = await db.collection("players").orderBy("totalScore", "desc").limit(100).get();
        const remote = [];
        snap.forEach(doc => remote.push(normalizeUserPin(doc.data())));
        saveLocalUsers(remote);
        return remote;
      } catch (err) {
        console.warn("Error leyendo ranking online, usando copia local:", err);
        return local;
      }
    },

    async saveUser(user, allUsers) {
      normalizeUserPin(user);
      saveLocalUsers(allUsers);
      if (!online || !db) return;
      try {
        await db.collection("players").doc(docId(user.username)).set({
          username: user.username,
          avatar: user.avatar,
          pin: user.pin || "",
          totalScore: user.totalScore,
          maxLevel: user.maxLevel || 0,
          completedLevels: user.completedLevels || {},
          gamesPlayed: user.gamesPlayed || 0,
          bestLevelScore: user.bestLevelScore || 0,
          totalCorrect: user.totalCorrect || 0,
          totalAttempts: user.totalAttempts || 0,
          updatedAt: Date.now()
        }, { merge: true });
      } catch (err) {
        console.warn("No se pudo sincronizar usuario en Firebase:", err);
      }
    }
  };
})();
