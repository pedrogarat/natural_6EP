/**
 * Gráficos SVG personalizados para "Aventura de la Nutrición"
 * Incluye: iconos de los 5 niveles, avatares de usuario, medallas y mascota.
 */

window.SVG_GRAPHICS = {
  // Banderas SVG (se ven perfectas en Windows, Mac, Android e iOS)
  flags: {
    es: `<svg class="flag-svg" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="24" height="16" rx="2.5" fill="#AA151B"/>
      <rect y="4" width="24" height="8" fill="#F1BF00"/>
      <rect x="5" y="6" width="3" height="4" rx="0.8" fill="#AA151B"/>
    </svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <clipPath id="ukClip"><rect width="24" height="16" rx="2.5"/></clipPath>
      <g clip-path="url(#ukClip)">
        <rect width="24" height="16" fill="#012169"/>
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" stroke-width="3.2"/>
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" stroke-width="1.6"/>
        <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" stroke-width="5"/>
        <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" stroke-width="3"/>
      </g>
    </svg>`
  },

  // Iconos temáticos de cada nivel
  levelIcons: {
    nutrition: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" fill="#E6FAF7"/>
        <path d="M40 16 C40 16 48 10 53 16 C48 22 40 20 40 16 Z" fill="#2EC4B6"/>
        <path d="M40 22 C31 20 20 26 20 40 C20 55 30 64 40 62 C50 64 60 55 60 40 C60 26 49 20 40 22 Z" fill="#FF6B6B"/>
        <path d="M27 34 C25 40 26 47 30 51" stroke="#FFA8A8" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M40 22 L40 13" stroke="#7F5539" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,
    digestive: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" fill="#FFF3E0"/>
        <path d="M36 14 L36 28 C25 30 20 40 23 50 C26 60 39 63 49 58 C56 54 58 45 53 39 C49 34 44 37 44 31 L44 14"
              fill="#FF9F1C" stroke="#D97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30 43 C31 50 38 54 44 52" stroke="#FFE0B2" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    respiratory: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" fill="#E8F1FF"/>
        <path d="M40 14 L40 34 M40 30 L28 38 M40 30 L52 38" stroke="#1D5FD6" stroke-width="4" stroke-linecap="round"/>
        <path d="M34 27 C23 27 16 38 17 52 C18 60 27 62 34 57 C36 55 36 42 34 27 Z" fill="#60A5FA" stroke="#2563EB" stroke-width="2.5"/>
        <path d="M46 27 C57 27 64 38 63 52 C62 60 53 62 46 57 C44 55 44 42 46 27 Z" fill="#60A5FA" stroke="#2563EB" stroke-width="2.5"/>
      </svg>`,
    circulatory: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" fill="#FFE6EC"/>
        <path d="M40 62 C40 62 18 48 18 32 C18 23 25 18 32 18 C36.5 18 39.2 21 40 24 C40.8 21 43.5 18 48 18 C55 18 62 23 62 32 C62 48 40 62 40 62 Z"
              fill="#EF476F" stroke="#C92A54" stroke-width="2.5"/>
        <polyline points="23,39 32,39 36,31 41,47 45,36 49,39 57,39" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    excretory: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" fill="#F3E8FF"/>
        <path d="M31 24 C21 24 18 35 21 44 C23 50 31 52 34 46 C36 42 32 39 33 35 C34 31 37 24 31 24 Z" fill="#9D4EDD" stroke="#601EC2" stroke-width="2.5"/>
        <path d="M49 24 C59 24 62 35 59 44 C57 50 49 52 46 46 C44 42 48 39 47 35 C46 31 43 24 49 24 Z" fill="#9D4EDD" stroke="#601EC2" stroke-width="2.5"/>
        <path d="M33 41 Q37 52 38 58 M47 41 Q43 52 42 58" stroke="#601EC2" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="40" cy="60" rx="7" ry="5" fill="#C77DFF" stroke="#601EC2" stroke-width="2"/>
      </svg>`
  },

  // Avatares divertidos para el registro de usuario
  avatars: [
    {
      id: "astro",
      name: "Explorador",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#2EC4B6"/>
        <circle cx="32" cy="34" r="18" fill="#FFFFFF"/>
        <rect x="20" y="25" width="24" height="14" rx="7" fill="#1E293B"/>
        <circle cx="27" cy="32" r="2.5" fill="#38BDF8"/>
        <circle cx="37" cy="32" r="2.5" fill="#38BDF8"/>
        <path d="M28 44 Q32 48 36 44" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "doc",
      name: "Científica",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#FF9F1C"/>
        <circle cx="32" cy="34" r="16" fill="#FDE68A"/>
        <path d="M16 30 C16 17 48 17 48 30 C44 24 20 24 16 30 Z" fill="#5C3A21"/>
        <circle cx="26" cy="33" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <circle cx="38" cy="33" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <line x1="30.5" y1="33" x2="33.5" y2="33" stroke="#1E293B" stroke-width="2"/>
        <circle cx="26" cy="33" r="1.8" fill="#1E293B"/>
        <circle cx="38" cy="33" r="1.8" fill="#1E293B"/>
        <path d="M27 42 Q32 46 37 42" stroke="#9A3412" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "owl",
      name: "Búho Sabio",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#8338EC"/>
        <ellipse cx="32" cy="36" rx="18" ry="16" fill="#C77DFF"/>
        <polygon points="18,22 26,24 21,31" fill="#9D4EDD"/>
        <polygon points="46,22 38,24 43,31" fill="#9D4EDD"/>
        <circle cx="25" cy="34" r="6" fill="#FFFFFF"/>
        <circle cx="39" cy="34" r="6" fill="#FFFFFF"/>
        <circle cx="25" cy="34" r="2.8" fill="#1E293B"/>
        <circle cx="39" cy="34" r="2.8" fill="#1E293B"/>
        <polygon points="32,37 29,42 35,42" fill="#FFBE0B"/>
      </svg>`
    },
    {
      id: "fox",
      name: "Zorro Veloz",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#EF476F"/>
        <polygon points="16,18 27,26 19,34" fill="#F97316"/>
        <polygon points="48,18 37,26 45,34" fill="#F97316"/>
        <ellipse cx="32" cy="37" rx="17" ry="14" fill="#FB923C"/>
        <path d="M18 39 Q32 52 46 39 Q32 44 18 39 Z" fill="#FFFFFF"/>
        <circle cx="26" cy="34" r="2.5" fill="#1E293B"/>
        <circle cx="38" cy="34" r="2.5" fill="#1E293B"/>
        <circle cx="32" cy="40" r="2.5" fill="#1E293B"/>
      </svg>`
    },
    {
      id: "bot",
      name: "BioBot",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#3A86FF"/>
        <line x1="32" y1="12" x2="32" y2="20" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="32" cy="11" r="3.5" fill="#FFBE0B"/>
        <rect x="17" y="20" width="30" height="26" rx="8" fill="#E2E8F0"/>
        <circle cx="26" cy="31" r="3.5" fill="#0F172A"/>
        <circle cx="38" cy="31" r="3.5" fill="#0F172A"/>
        <rect x="25" y="38" width="14" height="3.5" rx="1.7" fill="#2EC4B6"/>
      </svg>`
    }
  ],

  // Trofeo para ranking y pantalla final
  trophy: `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18 H58 V34 C58 46 50 54 40 54 C30 54 22 46 22 34 V18 Z" fill="#FFBE0B" stroke="#D97706" stroke-width="3"/>
      <path d="M22 23 H12 C12 34 16 40 23 40" stroke="#D97706" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M58 23 H68 C68 34 64 40 57 40" stroke="#D97706" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="35" y="54" width="10" height="10" fill="#D97706"/>
      <rect x="24" y="64" width="32" height="7" rx="3" fill="#B45309"/>
      <polygon points="40,24 43,31 50,31 44,35 46,42 40,38 34,42 36,35 30,31 37,31" fill="#FFFBEB"/>
    </svg>`,

  // Icono de estrella
  star(filled = true) {
    return `<svg viewBox="0 0 24 24" class="star-svg ${filled ? 'filled' : ''}" xmlns="http://www.w3.org/2000/svg">
      <polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.3"
        fill="${filled ? '#FFBE0B' : '#CBD5E1'}" stroke="${filled ? '#D97706' : '#94A3B8'}" stroke-width="1.4" stroke-linejoin="round"/>
    </svg>`;
  },

  // Medallas para el ranking (1º, 2º, 3º)
  medal(rank) {
    const colors = {
      1: { fill: "#FFD700", stroke: "#B45309", text: "1" },
      2: { fill: "#E2E8F0", stroke: "#64748B", text: "2" },
      3: { fill: "#FDBA74", stroke: "#9A3412", text: "3" }
    };
    const c = colors[rank];
    if (!c) return `<span class="rank-num">#${rank}</span>`;
    return `<svg viewBox="0 0 36 36" class="medal-svg" xmlns="http://www.w3.org/2000/svg">
      <polygon points="11,2 17,15 11,15" fill="#EF476F"/>
      <polygon points="25,2 19,15 25,15" fill="#3A86FF"/>
      <circle cx="18" cy="22" r="11" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <text x="18" y="26.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="${c.stroke}">${c.text}</text>
    </svg>`;
  },

  // Mascota principal de bienvenida (Célula simpática)
  mascot: `
    <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="mascot-svg">
      <defs>
        <radialGradient id="cellGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#6EE7B7"/>
          <stop offset="100%" stop-color="#0D9488"/>
        </radialGradient>
      </defs>
      <path d="M70 12 C106 10 128 36 126 70 C124 106 100 128 68 126 C34 124 12 102 14 68 C16 34 36 14 70 12 Z"
            fill="url(#cellGrad)" stroke="#0F766E" stroke-width="4"/>
      <circle cx="44" cy="40" r="10" fill="#A7F3D0" opacity="0.55"/>
      <circle cx="98" cy="96" r="12" fill="#A7F3D0" opacity="0.4"/>
      <circle cx="54" cy="64" r="9" fill="#FFFFFF"/>
      <circle cx="86" cy="64" r="9" fill="#FFFFFF"/>
      <circle cx="56" cy="64" r="4.5" fill="#0F172A"/>
      <circle cx="88" cy="64" r="4.5" fill="#0F172A"/>
      <circle cx="57.5" cy="62" r="1.6" fill="#FFFFFF"/>
      <circle cx="89.5" cy="62" r="1.6" fill="#FFFFFF"/>
      <path d="M56 84 Q70 98 84 84" stroke="#0F172A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="42" cy="76" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.8"/>
      <ellipse cx="98" cy="76" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.8"/>
    </svg>`
};
