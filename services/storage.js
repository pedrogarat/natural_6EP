/**
 * Capa de almacenamiento híbrida:
 * - Si Firebase está activado en config/firebase-config.js, sincroniza usuarios y ranking
 *   en Firestore (ranking global online válido para GitHub Pages).
 * - Si no está configurado o falla la conexión, usa localStorage sin interrumpir el juego.
 */
window.StorageService = (() => {
  const STORAGE_KEY = "nutricion_game_users_v1";
  const ACTIVE_USER_KEY = "nutricion_game_active_user_v1";

  const SEED_PLAYERS = [
    { username: "Dra. Clara", avatar: "doc", totalScore: 2850, maxLevel: 5, completedLevels: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 }, isSeed: true },
    { username: "BioBot 3000", avatar: "bot", totalScore: 2140, maxLevel: 4, completedLevels: { 1: 3, 2: 3, 3: 3, 4: 2 }, isSeed: true },
    { username: "Leo Rápido", avatar: "fox", totalScore: 1480, maxLevel: 3, completedLevels: { 1: 3, 2: 3, 3: 2 }, isSeed: true },
    { username: "Búho Nutri", avatar: "owl", totalScore: 920, maxLevel: 2, completedLevels: { 1: 3, 2: 2 }, isSeed: true }
  ];

  let db = null;
  let online = false;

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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PLAYERS));
      return [...SEED_PLAYERS];
    } catch {
      return [...SEED_PLAYERS];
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
      const local = loadLocalUsers();
      if (!online || !db) return local;
      try {
        const snap = await db.collection("players").orderBy("totalScore", "desc").limit(100).get();
        const remote = [];
        snap.forEach(doc => remote.push(doc.data()));
        if (remote.length === 0) return local;

        // Mezclar con rivales de ejemplo si hay pocos jugadores aún
        const merged = [...remote];
        SEED_PLAYERS.forEach(seed => {
          if (!merged.some(u => u.username.toLowerCase() === seed.username.toLowerCase())) {
            merged.push(seed);
          }
        });
        saveLocalUsers(merged);
        return merged;
      } catch (err) {
        console.warn("Error leyendo ranking online, usando copia local:", err);
        return local;
      }
    },

    async saveUser(user, allUsers) {
      saveLocalUsers(allUsers);
      if (!online || !db || user.isSeed) return;
      try {
        await db.collection("players").doc(docId(user.username)).set({
          username: user.username,
          avatar: user.avatar,
          totalScore: user.totalScore,
          maxLevel: user.maxLevel || 0,
          completedLevels: user.completedLevels || {},
          updatedAt: Date.now()
        }, { merge: true });
      } catch (err) {
        console.warn("No se pudo sincronizar usuario en Firebase:", err);
      }
    }
  };
})();
