/* Visual kubus 3D untuk header section "Produk Unggulan" — dipisah dari
   page.tsx supaya lebih gampang di-tweak sendiri tanpa nyentuh markup lain.
   Bukan React component ber-state, cukup SVG statis (server component). */

export default function ProdukVisual() {
  return (
    <div className="produk-head-visual" aria-hidden="true">
      <svg viewBox="0 0 440 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pvPlatformTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F4FC" />
          </linearGradient>
        </defs>

        {/* orbit — garis solid tipis + titik-titik kecil */}
        <g>
          <ellipse cx="220" cy="178" rx="195" ry="92" fill="none" stroke="#C3CEEB" strokeOpacity=".55" strokeWidth="1.1" />
          <circle cx="254" cy="87" r="3" fill="#8FA0DD" />
          <circle cx="37" cy="147" r="3" fill="#8FA0DD" />
          <circle cx="412" cy="162" r="3" fill="#8FA0DD" />
          <circle cx="153" cy="265" r="3" fill="#8FA0DD" />
        </g>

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

        {/* ===== cube — grid 3x3 di tiap sisi (gaya "rubik's cube") ===== */}
        <g strokeLinejoin="round">
          {/* ---------- TOP FACE (3x3) ---------- */}
          <g stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="1">
            <path d="M220 62 L245.33 75.33 L220 88.67 L194.67 75.33 Z" fill="#EDF1FD" />
            <path d="M245.33 75.33 L270.67 88.67 L245.33 102 L220 88.67 Z" fill="#E3E9FC" />
            <path d="M270.67 88.67 L296 102 L270.67 115.33 L245.33 102 Z" fill="#D8E0FB" />
            <path d="M194.67 75.33 L220 88.67 L194.67 102 L169.33 88.67 Z" fill="#E3E9FC" />
            <path d="M220 88.67 L245.33 102 L220 115.33 L194.67 102 Z" fill="#D8E0FB" />
            <path d="M245.33 102 L270.67 115.33 L245.33 128.67 L220 115.33 Z" fill="#CBD5FA" />
            <path d="M169.33 88.67 L194.67 102 L169.33 115.33 L144 102 Z" fill="#D8E0FB" />
            <path d="M194.67 102 L220 115.33 L194.67 128.67 L169.33 115.33 Z" fill="#CBD5FA" />
            <path d="M220 115.33 L245.33 128.67 L220 142 L194.67 128.67 Z" fill="#BFCCF8" />
          </g>

          {/* ---------- LEFT FACE (3x3) ---------- */}
          <g stroke="#FFFFFF" strokeOpacity=".3" strokeWidth="1">
            <path d="M144 102 L169.33 115.33 L169.33 150 L144 136.67 Z" fill="#93A8E8" />
            <path d="M169.33 115.33 L194.67 128.67 L194.67 163.33 L169.33 150 Z" fill="#8598E2" />
            <path d="M194.67 128.67 L220 142 L220 176.67 L194.67 163.33 Z" fill="#7488DB" />
            <path d="M144 136.67 L169.33 150 L169.33 184.67 L144 171.33 Z" fill="#7488DB" />
            <path d="M169.33 150 L194.67 163.33 L194.67 198 L169.33 184.67 Z" fill="#6678D2" />
            <path d="M194.67 163.33 L220 176.67 L220 211.33 L194.67 198 Z" fill="#5A6BC9" />
            <path d="M144 171.33 L169.33 184.67 L169.33 219.33 L144 206 Z" fill="#5A6BC9" />
            <path d="M169.33 184.67 L194.67 198 L194.67 232.67 L169.33 219.33 Z" fill="#4E5FC0" />
            <path d="M194.67 198 L220 211.33 L220 246 L194.67 232.67 Z" fill="#4456B5" />
          </g>

          {/* ---------- RIGHT FACE (3x3) ---------- */}
          <g stroke="#FFFFFF" strokeOpacity=".18" strokeWidth="1">
            <path d="M220 142 L245.33 128.67 L245.33 163.33 L220 176.67 Z" fill="#6E86D6" />
            <path d="M245.33 128.67 L270.67 115.33 L270.67 150 L245.33 163.33 Z" fill="#5B70C4" />
            <path d="M270.67 115.33 L296 102 L296 136.67 L270.67 150 Z" fill="#4A5DB4" />
            <path d="M220 176.67 L245.33 163.33 L245.33 198 L220 211.33 Z" fill="#5B70C4" />
            <path d="M245.33 163.33 L270.67 150 L270.67 184.67 L245.33 198 Z" fill="#4A5DB4" />
            <path d="M270.67 150 L296 136.67 L296 171.33 L270.67 184.67 Z" fill="#3C4DA0" />
            <path d="M220 211.33 L245.33 198 L245.33 232.67 L220 246 Z" fill="#4A5DB4" />
            <path d="M245.33 198 L270.67 184.67 L270.67 219.33 L245.33 232.67 Z" fill="#3C4DA0" />
            <path d="M270.67 184.67 L296 171.33 L296 206 L270.67 219.33 Z" fill="#30408C" />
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

        {/* ===== badges — diperkecil (~85%) & ditarik lebih dekat ke kubus ===== */}
        <g>
          <rect x="52" y="48" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <path d="M67 82 h22 M69.5 82 v-11 M78 82 v-11 M86.5 82 v-11 M67 71 L78 62 L89 71" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g>
          <rect x="336" y="48" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <rect x="352" y="59" width="20" height="32" rx="3.5" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="359" y1="87" x2="365" y2="87" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" />
        </g>
        <g>
          <rect x="24" y="216" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <rect x="37" y="229" width="26" height="19" rx="3" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="37" y1="236" x2="63" y2="236" stroke="#2C4A8C" strokeWidth="1.7" />
          <line x1="42" y1="243" x2="50" y2="243" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" />
        </g>
        <g>
          <rect x="364" y="216" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#E4E8F4" strokeWidth="1.2" />
          <circle cx="390" cy="242" r="12.5" stroke="#2C4A8C" strokeWidth="1.7" />
          <path d="M390 234.5 v8 l5.5 3.5" stroke="#2C4A8C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}