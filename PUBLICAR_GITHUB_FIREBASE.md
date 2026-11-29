# Cómo publicar "Aventura de la Nutrición" en GitHub Pages con Ranking Online (Firebase)

Tu juego está preparado para funcionar **100% gratis** en **GitHub Pages** (para PC, tablet y móvil) y con **ranking compartido online** entre todos los jugadores usando **Firebase Firestore**.

---

## Parte 1: Activar el Ranking Online con Firebase (5 minutos)

1. Entra en [Firebase Console](https://console.firebase.google.com/) e inicia sesión con tu cuenta de Google.
2. Haz clic en **Agregar proyecto** (por ejemplo: `aventura-nutricion`) y sigue los pasos.
3. En el menú izquierdo, entra en **Compilación → Firestore Database** y pulsa **Crear base de datos**:
   - Elige la ubicación más cercana (por ejemplo `eur3 (europe-west)`).
   - Selecciona **Comenzar en modo de prueba** (luego puedes ajustar las reglas para permitir lectura/escritura solo en la colección `players`).
4. En el menú izquierdo, pulsa el icono de engranaje **Configuración del proyecto** → baja hasta **Tus apps** → pulsa el icono Web **`</>`** → ponle un nombre (ej. `nutricion-web`) y pulsa **Registrar app**.
5. Firebase te mostrará un bloque `firebaseConfig` con 6 valores (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
6. Abre el archivo `config/firebase-config.js`, pega esos 6 valores y cambia `enabled: false` a **`enabled: true`**.

> Si no configuras Firebase todavía, no pasa nada: la app detecta `enabled: false` y funciona automáticamente en **Modo Local** (`localStorage`).

---

## Parte 2: Publicar la web en GitHub Pages

1. Crea un repositorio público nuevo en [GitHub](https://github.com/new) (por ejemplo: `aventura-nutricion`).
2. Sube **todo el contenido de la carpeta `web/`** a la raíz del repositorio (`index.html`, `styles.css`, `app.js`, y las carpetas `config/`, `services/`, `data/`, `svg/`, `audio/`).
3. En tu repositorio de GitHub, ve a **Settings → Pages**.
4. En **Source**, selecciona **Deploy from a branch**, elige la rama **`main`** y carpeta **`/ (root)`**, y pulsa **Save**.
5. En 1–2 minutos tendrás tu enlace público listo:
   `https://TU_USUARIO.github.io/aventura-nutricion/`

---

## Parte 3: Cómo ampliar el catálogo de preguntas (con salida aleatoria)

Para añadir preguntas nuevas en cualquier momento, solo tienes que editar **`data/levels.js`**:

- **Test (`quiz`)**: añade nuevos objetos al array `questions`. El juego baraja automáticamente el banco completo, elige `questionsPerRound` preguntas al azar (por defecto 4) y además **baraja el orden de las 4 opciones** en cada partida.
- **Verdadero o Falso (`truefalse`)**: añade nuevas frases al array `questions`. Cada partida toma `questionsPerRound` al azar.
- **Relaciona conceptos (`match`)**: añade nuevas parejas `{ left, right }` al array `pairs`. Cada partida selecciona `pairsPerRound` al azar y mezcla ambas columnas.
- **Sopa de letras (`wordsearch`)**: añade palabras `{ word, hint }` al array `words`. Cada partida elige `wordsPerRound` palabras al azar y genera un tablero nuevo con palabras horizontales, verticales y diagonales que se cruzan entre sí.
