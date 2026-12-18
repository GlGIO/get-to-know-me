/** Hand-drawn SVG art for the shop scene. */

export const INK = "#1b1a2e";

export function Lamp({ shade }: { shade: string }) {
  return (
    <svg viewBox="0 0 120 200" className="lamp-art" aria-hidden="true">
      <line x1="60" y1="0" x2="60" y2="130" stroke={INK} strokeWidth="4" />
      <rect x="50" y="122" width="20" height="18" rx="4" fill="#3a3550" stroke={INK} strokeWidth="4" />
      <path d="M14 182 Q18 140 60 136 Q102 140 106 182 Z" fill={shade} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M30 168 Q36 150 56 146" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="184" rx="18" ry="9" className="lamp-bulb" fill="#ffe7a8" stroke={INK} strokeWidth="4" />
    </svg>
  );
}

export function ShopWindow() {
  return (
    <svg viewBox="0 0 260 340" className="window-art" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b3f8f" />
          <stop offset="0.55" stopColor="#ff8a6b" />
          <stop offset="1" stopColor="#ffd08a" />
        </linearGradient>
        <clipPath id="glass">
          <path d="M22 300 V110 A108 92 0 0 1 238 110 V300 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#glass)">
        <rect x="0" y="0" width="260" height="340" fill="url(#sky)" />
        <circle cx="160" cy="226" r="44" fill="#ffe08f" className="sun" />
        <g className="clouds">
          <path d="M30 120 q12 -18 30 -6 q14 -16 32 0 q16 2 10 14 H34 q-12 0 -4 -8 Z" fill="#ffd9c2" opacity="0.85" />
          <path d="M150 80 q10 -14 24 -4 q12 -12 26 0 q12 2 8 11 H154 q-10 0 -4 -7 Z" fill="#ffd9c2" opacity="0.7" />
          <path d="M290 132 q12 -18 30 -6 q14 -16 32 0 q16 2 10 14 H294 q-12 0 -4 -8 Z" fill="#ffd9c2" opacity="0.85" />
        </g>
        <rect x="0" y="230" width="260" height="110" fill="#2b4f7a" />
        <g className="shimmer" stroke="#ffd08a" strokeWidth="3" strokeLinecap="round">
          <line x1="128" y1="244" x2="192" y2="244" />
          <line x1="140" y1="258" x2="180" y2="258" />
          <line x1="148" y1="272" x2="172" y2="272" />
          <line x1="40" y1="286" x2="70" y2="286" opacity="0.5" />
        </g>
        <path d="M0 236 Q40 226 80 236 T160 236 T260 236 V244 H0 Z" fill="#3d6a9a" />
        <g className="boat">
          <path d="M58 236 h52 l-10 14 h-32 Z" fill="#fff4dc" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <line x1="84" y1="236" x2="84" y2="184" stroke={INK} strokeWidth="4" />
          <path d="M86 188 L112 230 H86 Z" fill="#ff6f91" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M82 196 L62 230 H82 Z" fill="#fff4dc" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      </g>
      {/* frame */}
      <path
        d="M22 300 V110 A108 92 0 0 1 238 110 V300 Z"
        fill="none"
        stroke="#7a3d1c"
        strokeWidth="18"
        strokeLinejoin="round"
      />
      <path d="M22 300 V110 A108 92 0 0 1 238 110 V300 Z" fill="none" stroke={INK} strokeWidth="5" />
      <line x1="130" y1="20" x2="130" y2="300" stroke="#7a3d1c" strokeWidth="10" />
      <line x1="22" y1="170" x2="238" y2="170" stroke="#7a3d1c" strokeWidth="10" />
      <path d="M40 120 Q60 70 110 52" stroke="#fff" strokeOpacity="0.35" strokeWidth="8" strokeLinecap="round" fill="none" />
      <rect x="4" y="298" width="252" height="24" rx="6" fill="#b8662f" stroke={INK} strokeWidth="5" />
    </svg>
  );
}

export type RobotMood = "idle" | "listening" | "talking" | "surprised";

export function Robot({ mood, small = false }: { mood: RobotMood; small?: boolean }) {
  return (
    <svg
      viewBox={small ? "14 0 192 170" : "0 0 220 300"}
      className={`robot robot--${mood} ${small ? "robot--small" : ""}`}
      aria-hidden="true"
    >
      {!small && (
        <g className="robot-body">
          <g className="robot-arm robot-arm--l">
            <path d="M52 200 C26 214 22 250 30 280" stroke={INK} strokeWidth="22" strokeLinecap="round" fill="none" />
            <path d="M52 200 C26 214 22 250 30 280" stroke="#9fb8c9" strokeWidth="13" strokeLinecap="round" fill="none" />
          </g>
          <g className="robot-arm robot-arm--r">
            <path d="M168 200 C194 214 198 250 190 280" stroke={INK} strokeWidth="22" strokeLinecap="round" fill="none" />
            <path d="M168 200 C194 214 198 250 190 280" stroke="#9fb8c9" strokeWidth="13" strokeLinecap="round" fill="none" />
            <circle cx="190" cy="282" r="14" fill="#fff4dc" stroke={INK} strokeWidth="5" />
          </g>
          <rect x="96" y="158" width="28" height="22" fill="#c9c2b0" stroke={INK} strokeWidth="5" />
          <rect x="44" y="176" width="132" height="150" rx="36" fill="#9fb8c9" stroke={INK} strokeWidth="5" />
          <path d="M70 200 H150 V300 H70 Z" fill="#ff6f91" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M70 200 L56 182 M150 200 L164 182" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <text x="110" y="234" textAnchor="middle" className="robot-apron">S&amp;C</text>
          <rect x="88" y="250" width="44" height="30" rx="6" fill="none" stroke={INK} strokeWidth="4" />
        </g>
      )}
      <g className="robot-head">
        <line x1="110" y1="42" x2="110" y2="16" stroke={INK} strokeWidth="5" />
        <circle cx="110" cy="12" r="9" className="robot-bulb" fill="#ff6f91" stroke={INK} strokeWidth="4" />
        <rect x="16" y="80" width="18" height="44" rx="7" fill="#c9c2b0" stroke={INK} strokeWidth="5" />
        <rect x="186" y="80" width="18" height="44" rx="7" fill="#c9c2b0" stroke={INK} strokeWidth="5" />
        <rect x="30" y="40" width="160" height="122" rx="30" fill="#fff4dc" stroke={INK} strokeWidth="5" />
        <path d="M46 60 Q50 50 64 48" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        <rect x="48" y="58" width="124" height="86" rx="20" fill={INK} />
        <rect x="54" y="64" width="112" height="74" rx="15" fill="none" stroke="#7cf5c8" strokeOpacity="0.18" strokeWidth="3" />
        <g className="robot-eyes">
          <rect x="76" y="80" width="20" height="28" rx="10" className="robot-eye" fill="#7cf5c8" />
          <rect x="124" y="80" width="20" height="28" rx="10" className="robot-eye" fill="#7cf5c8" />
        </g>
        <path d="M96 122 Q110 132 124 122" className="robot-smile" stroke="#7cf5c8" strokeWidth="5" strokeLinecap="round" fill="none" />
        <ellipse cx="110" cy="126" rx="10" ry="7" className="robot-talk" fill="#7cf5c8" />
        <circle cx="64" cy="122" r="7" fill="#ff6f91" opacity="0.55" />
        <circle cx="156" cy="122" r="7" fill="#ff6f91" opacity="0.55" />
      </g>
    </svg>
  );
}

export function Bell() {
  return (
    <svg viewBox="0 0 120 92" className="bell-art" aria-hidden="true">
      <rect x="6" y="70" width="108" height="18" rx="7" fill="#e5432d" stroke={INK} strokeWidth="5" />
      <g className="bell-dome">
        <path d="M18 72 Q18 22 60 22 Q102 22 102 72 Z" fill="#cfd6da" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M34 58 Q36 38 54 32" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
      <g className="bell-knob">
        <rect x="56" y="8" width="8" height="16" fill="#8a979b" stroke={INK} strokeWidth="4" />
        <ellipse cx="60" cy="8" rx="13" ry="6" fill="#cfd6da" stroke={INK} strokeWidth="4" />
      </g>
    </svg>
  );
}

export function Printer() {
  return (
    <svg viewBox="0 0 150 120" className="printer-art" aria-hidden="true">
      <g className="printer-paper">
        <path d="M40 60 V6 H110 V60 Z" fill="#fffdf5" stroke={INK} strokeWidth="4" />
        <line x1="52" y1="20" x2="98" y2="20" stroke={INK} strokeWidth="3" strokeDasharray="6 4" />
        <line x1="52" y1="32" x2="86" y2="32" stroke={INK} strokeWidth="3" />
        <line x1="52" y1="44" x2="94" y2="44" stroke={INK} strokeWidth="3" />
      </g>
      <rect x="10" y="54" width="130" height="60" rx="16" fill="#e8ece9" stroke={INK} strokeWidth="5" />
      <rect x="30" y="56" width="90" height="10" rx="5" fill={INK} />
      <rect x="10" y="94" width="130" height="20" rx="10" fill="#c7cfcb" stroke={INK} strokeWidth="5" />
      <circle cx="122" cy="80" r="6" className="printer-led" fill="#3be08d" stroke={INK} strokeWidth="3" />
      <rect x="24" y="76" width="40" height="8" rx="4" fill="#c7cfcb" />
    </svg>
  );
}

export function Cat() {
  return (
    <svg viewBox="0 0 150 90" className="cat-art" aria-hidden="true">
      <g className="cat-tail">
        <path d="M118 70 Q146 66 140 44 Q136 32 126 36" stroke={INK} strokeWidth="15" strokeLinecap="round" fill="none" />
        <path d="M118 70 Q146 66 140 44 Q136 32 126 36" stroke="#f0913f" strokeWidth="8" strokeLinecap="round" fill="none" />
      </g>
      <g className="cat-body">
        <ellipse cx="80" cy="64" rx="48" ry="24" fill="#f0913f" stroke={INK} strokeWidth="5" />
        <path d="M64 50 q8 6 4 16 M84 46 q8 6 4 18" stroke="#c96a22" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g className="cat-head">
          <path d="M22 44 L26 20 L40 34 Z M50 34 L62 20 L62 44 Z" fill="#f0913f" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="42" cy="54" rx="26" ry="22" fill="#f0913f" stroke={INK} strokeWidth="5" />
          <path d="M28 54 q5 4 10 0 M46 54 q5 4 10 0" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="42" cy="62" rx="3" ry="2" fill={INK} />
        </g>
      </g>
    </svg>
  );
}
