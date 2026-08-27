/* Visual kubus 3D untuk header section "Produk Unggulan" — dipisah dari
   page.tsx supaya lebih gampang di-tweak sendiri tanpa nyentuh markup lain.
   Bukan React component ber-state, cukup SVG statis (server component).

   - kubus & platform: tema biru/putih (tanpa gold)
   - tiap sisi kubus pakai 1 gradasi + animasi geser pelan (efek berkilau menyeluruh)
   - SETIAP kotak kecil (grid 3x3) juga punya animasi opacity sendiri dengan delay
     bertahap (staggered), jadi kelihatan ada gelombang cahaya yang jalan diagonal
   - badge ikon: kotak putih, ikon biru navy
*/

export default function ProdukVisual() {
  return (
    <div className="produk-head-visual" aria-hidden="true">
      <svg viewBox="0 0 440 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pvPlatformTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F4FC" />
          </linearGradient>

          {/* gradasi biru per sisi kubus — animasi geser pelan biar kesannya berkilau/hidup */}
          <linearGradient id="pvTopFace" x1="0" y1="0" x2="1" y2="1">
            <animateTransform attributeName="gradientTransform" type="translate" values="-0.3 -0.3; 0.3 0.3; -0.3 -0.3" dur="4s" repeatCount="indefinite" />
            <stop offset="0%" stopColor="#F5F8FE" />
            <stop offset="50%" stopColor="#DCE4FA" />
            <stop offset="100%" stopColor="#BFCCF8" />
          </linearGradient>
          <linearGradient id="pvLeftFace" x1="0" y1="0" x2="1" y2="1">
            <animateTransform attributeName="gradientTransform" type="translate" values="-0.3 -0.3; 0.3 0.3; -0.3 -0.3" dur="4s" repeatCount="indefinite" />
            <stop offset="0%" stopColor="#93A8E8" />
            <stop offset="50%" stopColor="#6B7FD6" />
            <stop offset="100%" stopColor="#4456B5" />
          </linearGradient>
          <linearGradient id="pvRightFace" x1="0" y1="1" x2="1" y2="0">
            <animateTransform attributeName="gradientTransform" type="translate" values="-0.3 -0.3; 0.3 0.3; -0.3 -0.3" dur="4s" repeatCount="indefinite" />
            <stop offset="0%" stopColor="#30408C" />
            <stop offset="50%" stopColor="#5468C0" />
            <stop offset="100%" stopColor="#6E86D6" />
          </linearGradient>
        </defs>

        {/* platform shadow (lapis bawah) */}
        <ellipse cx="220" cy="326" rx="138" ry="18" fill="#1B2E63" opacity=".13" />

        {/* platform — lapis bawah (lebih besar) */}
        <g transform="translate(-33,-23.75) scale(1.15)">
          <path d="M121.5 257.85 L206.5 282.15 L206.5 300.15 L121.5 275.85 Z" fill="#CDD6F0" />
          <path d="M206.5 282.15 L318.5 257.85 L318.5 275.85 L206.5 300.15 Z" fill="#BEC9EC" />
          <path
            d="M233.5 225.85 L318.5 250.15 Q332 254 318.5 257.85 L233.5 282.15 Q220 286 206.5 282.15 L121.5 257.85 Q108 254 121.5 250.15 L206.5 225.85 Q220 222 233.5 225.85 Z"
            fill="url(#pvPlatformTop)"
            stroke="#D6DDF2"
            strokeWidth="1.2"
          />
        </g>

        {/* platform — lapis atas (lebih kecil, dekat kubus) */}
        <g transform="translate(22,20.5) scale(0.9)">
          <path d="M121.5 257.85 L206.5 282.15 L206.5 300.15 L121.5 275.85 Z" fill="#D2DAF2" />
          <path d="M206.5 282.15 L318.5 257.85 L318.5 275.85 L206.5 300.15 Z" fill="#C3CDEE" />
          <path
            d="M233.5 225.85 L318.5 250.15 Q332 254 318.5 257.85 L233.5 282.15 Q220 286 206.5 282.15 L121.5 257.85 Q108 254 121.5 250.15 L206.5 225.85 Q220 222 233.5 225.85 Z"
            fill="url(#pvPlatformTop)"
            stroke="#DDE3F4"
            strokeWidth="1.2"
          />
        </g>

        {/* bayangan lembut kubus di atas lapis atas platform — memberi kesan melayang */}
        <ellipse cx="220" cy="234" rx="52" ry="9" fill="#1B2E63" opacity=".10" />

        {/* ===== cube — 1 gradasi biru per sisi (bergerak), grid putih, tiap kotak kecil kedap-kedip bergilir ===== */}
        <g strokeLinejoin="round">
          {/* ---------- TOP FACE (3x3) ---------- */}
          <g fill="url(#pvTopFace)" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="1">
            <path d="M220 62 L245.33 75.33 L220 88.67 L194.67 75.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0s" repeatCount="indefinite" /></path>
            <path d="M245.33 75.33 L270.67 88.67 L245.33 102 L220 88.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.12s" repeatCount="indefinite" /></path>
            <path d="M270.67 88.67 L296 102 L270.67 115.33 L245.33 102 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.24s" repeatCount="indefinite" /></path>
            <path d="M194.67 75.33 L220 88.67 L194.67 102 L169.33 88.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.12s" repeatCount="indefinite" /></path>
            <path d="M220 88.67 L245.33 102 L220 115.33 L194.67 102 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.24s" repeatCount="indefinite" /></path>
            <path d="M245.33 102 L270.67 115.33 L245.33 128.67 L220 115.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.36s" repeatCount="indefinite" /></path>
            <path d="M169.33 88.67 L194.67 102 L169.33 115.33 L144 102 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.24s" repeatCount="indefinite" /></path>
            <path d="M194.67 102 L220 115.33 L194.67 128.67 L169.33 115.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.36s" repeatCount="indefinite" /></path>
            <path d="M220 115.33 L245.33 128.67 L220 142 L194.67 128.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.48s" repeatCount="indefinite" /></path>
          </g>

          {/* ---------- LEFT FACE (3x3) ---------- */}
          <g fill="url(#pvLeftFace)" stroke="#FFFFFF" strokeOpacity=".3" strokeWidth="1">
            <path d="M144 102 L169.33 115.33 L169.33 150 L144 136.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.1s" repeatCount="indefinite" /></path>
            <path d="M169.33 115.33 L194.67 128.67 L194.67 163.33 L169.33 150 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.22s" repeatCount="indefinite" /></path>
            <path d="M194.67 128.67 L220 142 L220 176.67 L194.67 163.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.34s" repeatCount="indefinite" /></path>
            <path d="M144 136.67 L169.33 150 L169.33 184.67 L144 171.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.22s" repeatCount="indefinite" /></path>
            <path d="M169.33 150 L194.67 163.33 L194.67 198 L169.33 184.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.34s" repeatCount="indefinite" /></path>
            <path d="M194.67 163.33 L220 176.67 L220 211.33 L194.67 198 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.46s" repeatCount="indefinite" /></path>
            <path d="M144 171.33 L169.33 184.67 L169.33 219.33 L144 206 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.34s" repeatCount="indefinite" /></path>
            <path d="M169.33 184.67 L194.67 198 L194.67 232.67 L169.33 219.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.46s" repeatCount="indefinite" /></path>
            <path d="M194.67 198 L220 211.33 L220 246 L194.67 232.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.58s" repeatCount="indefinite" /></path>
          </g>

          {/* ---------- RIGHT FACE (3x3) ---------- */}
          <g fill="url(#pvRightFace)" stroke="#FFFFFF" strokeOpacity=".18" strokeWidth="1">
            <path d="M220 142 L245.33 128.67 L245.33 163.33 L220 176.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.2s" repeatCount="indefinite" /></path>
            <path d="M245.33 128.67 L270.67 115.33 L270.67 150 L245.33 163.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.32s" repeatCount="indefinite" /></path>
            <path d="M270.67 115.33 L296 102 L296 136.67 L270.67 150 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.44s" repeatCount="indefinite" /></path>
            <path d="M220 176.67 L245.33 163.33 L245.33 198 L220 211.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.32s" repeatCount="indefinite" /></path>
            <path d="M245.33 163.33 L270.67 150 L270.67 184.67 L245.33 198 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.44s" repeatCount="indefinite" /></path>
            <path d="M270.67 150 L296 136.67 L296 171.33 L270.67 184.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.56s" repeatCount="indefinite" /></path>
            <path d="M220 211.33 L245.33 198 L245.33 232.67 L220 246 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.44s" repeatCount="indefinite" /></path>
            <path d="M245.33 198 L270.67 184.67 L270.67 219.33 L245.33 232.67 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.56s" repeatCount="indefinite" /></path>
            <path d="M270.67 184.67 L296 171.33 L296 206 L270.67 219.33 Z"><animate attributeName="opacity" values="1;0.45;1" dur="2.4s" begin="0.68s" repeatCount="indefinite" /></path>
          </g>

          {/* outline tipis biar siluet kubus tetap tegas */}
          <path
            d="M220 62 L296 102 L296 206 L220 246 L144 206 L144 102 Z"
            fill="none"
            stroke="#33459C"
            strokeOpacity=".25"
            strokeWidth="1.4"
          />
        </g>

        {/* ===== badges — kotak putih, ikon biru navy, border biru gelap + segmen terang berjalan muter ===== */}
        <g>
          <rect x="52" y="48" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#1B2A54" strokeWidth="1.4" />
          <rect x="52" y="48" width="52" height="52" rx="14" fill="none" stroke="#7FA8FF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="30 154">
            <animate attributeName="stroke-dashoffset" values="0;-184" dur="2.2s" repeatCount="indefinite" />
          </rect>
          <path d="M67 82 h22 M69.5 82 v-11 M78 82 v-11 M86.5 82 v-11 M67 71 L78 62 L89 71" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g>
          <rect x="336" y="48" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#1B2A54" strokeWidth="1.4" />
          <rect x="336" y="48" width="52" height="52" rx="14" fill="none" stroke="#7FA8FF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="30 154">
            <animate attributeName="stroke-dashoffset" values="0;-184" dur="2.2s" begin="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x="352" y="59" width="20" height="32" rx="3.5" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="359" y1="87" x2="365" y2="87" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" />
        </g>
        <g>
          <rect x="24" y="216" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#1B2A54" strokeWidth="1.4" />
          <rect x="24" y="216" width="52" height="52" rx="14" fill="none" stroke="#7FA8FF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="30 154">
            <animate attributeName="stroke-dashoffset" values="0;-184" dur="2.2s" begin="1s" repeatCount="indefinite" />
          </rect>
          <rect x="37" y="229" width="26" height="19" rx="3" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="37" y1="236" x2="63" y2="236" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="42" y1="243" x2="50" y2="243" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" />
        </g>
        <g>
          <rect x="364" y="216" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#1B2A54" strokeWidth="1.4" />
          <rect x="364" y="216" width="52" height="52" rx="14" fill="none" stroke="#7FA8FF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="30 154">
            <animate attributeName="stroke-dashoffset" values="0;-184" dur="2.2s" begin="1.5s" repeatCount="indefinite" />
          </rect>
          <circle cx="390" cy="242" r="12.5" stroke="#2C4A8C" strokeWidth="1.7" />
          <path d="M390 234.5 v8 l5.5 3.5" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}