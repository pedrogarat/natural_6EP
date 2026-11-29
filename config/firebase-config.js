/**
 * Configuración de Firebase para Ranking Online Global (GitHub Pages)
 *
 * INSTRUCCIONES RÁPIDAS:
 * 1. Crea un proyecto gratuito en https://console.firebase.google.com/
 * 2. Activa "Firestore Database" (en modo de prueba o con reglas para la colección "players").
 * 3. Crea una app Web y copia aquí tus credenciales.
 * 4. Cambia `enabled: false` a `enabled: true`.
 *
 * Mientras `enabled` sea `false`, la app funcionará automáticamente en modo local (localStorage).
 */
window.FIREBASE_CONFIG = {
  enabled: false,
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};
