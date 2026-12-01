import React from 'react';

export const WelcomeIllustration: React.FC = () => (
  <div className="relative w-full max-w-[420px] aspect-[4/3] flex items-center justify-center select-none" aria-hidden="true">
    {/* Soft ambient warm glow */}
    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFD581]/50 via-[#FFC146]/25 to-transparent blur-2xl" />
    <svg viewBox="0 0 420 330" className="relative w-full h-full drop-shadow-[0_22px_36px_rgba(180,124,24,0.16)]">
      <defs>
        <linearGradient id="laptopBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#FFE4AD" />
        </linearGradient>
        <linearGradient id="laptopBase" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE6B3" />
          <stop offset="50%" stopColor="#FFF7E6" />
          <stop offset="100%" stopColor="#FFD581" />
        </linearGradient>
        <linearGradient id="goldBar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFB41D" />
          <stop offset="100%" stopColor="#FFD581" />
        </linearGradient>
        <linearGradient id="docGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFEECD" stopOpacity="0.82" />
        </linearGradient>
      </defs>

      {/* Soft platform shadow */}
      <ellipse cx="215" cy="282" rx="145" ry="22" fill="#E8B968" fillOpacity="0.22" />

      {/* Back floating document */}
      <g transform="translate(86, 42) rotate(-7)">
        <rect width="108" height="132" rx="14" fill="url(#docGlass)" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="16" y="20" width="46" height="8" rx="4" fill="#FFC146" />
        <rect x="16" y="38" width="74" height="6" rx="3" fill="#E5C896" fillOpacity="0.55" />
        <rect x="16" y="52" width="60" height="6" rx="3" fill="#E5C896" fillOpacity="0.55" />
        <rect x="16" y="66" width="68" height="6" rx="3" fill="#E5C896" fillOpacity="0.55" />
        <rect x="16" y="88" width="32" height="26" rx="6" fill="#FFEECD" />
        <circle cx="32" cy="101" r="8" fill="#FFB41D" fillOpacity="0.8" />
      </g>

      {/* Floating top-right analytics mini-card */}
      <g transform="translate(274, 52) rotate(5)">
        <rect width="92" height="68" rx="14" fill="url(#docGlass)" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M16 48 L32 34 L48 40 L68 20" fill="none" stroke="#FFB41D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="68" cy="20" r="4" fill="#FFB41D" />
        <rect x="16" y="14" width="30" height="5" rx="2.5" fill="#D4B07A" fillOpacity="0.5" />
      </g>

      {/* Laptop screen assembly */}
      <g transform="translate(115, 78)">
        <rect x="0" y="0" width="206" height="142" rx="16" fill="#4A3724" />
        <rect x="7" y="7" width="192" height="128" rx="11" fill="#FFFAF0" />

        {/* Screen top header bar */}
        <rect x="18" y="18" width="64" height="7" rx="3.5" fill="#E6C999" fillOpacity="0.6" />
        <circle cx="178" cy="21" r="4" fill="#FFC146" />
        <circle cx="166" cy="21" r="4" fill="#FFEECD" />

        {/* Bar Chart inside laptop */}
        <rect x="24" y="84" width="18" height="36" rx="5" fill="#FFEECD" />
        <rect x="49" y="64" width="18" height="56" rx="5" fill="#FFD581" />
        <rect x="74" y="48" width="18" height="72" rx="5" fill="#FFC146" />
        <rect x="99" y="38" width="18" height="82" rx="5" fill="url(#goldBar)" />

        {/* Mini Trend Line on right side of screen */}
        <rect x="128" y="38" width="56" height="82" rx="10" fill="#FFEECD" fillOpacity="0.55" />
        <path
          d="M136 98 C144 88, 150 92, 158 76 C164 64, 170 68, 176 54"
          fill="none"
          stroke="#FFB41D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="176" cy="54" r="3.5" fill="#FFB41D" />
        <rect x="136" y="48" width="26" height="5" rx="2.5" fill="#C9A56B" fillOpacity="0.5" />
      </g>

      {/* Laptop base */}
      <path
        d="M84 222 L350 222 L372 254 C375 259 371 266 364 266 L70 266 C63 266 59 259 62 254 Z"
        fill="url(#laptopBase)"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <rect x="184" y="232" width="66" height="14" rx="5" fill="#D9B67C" fillOpacity="0.35" />

      {/* Magnifying Glass */}
      <g transform="translate(268, 168)">
        <circle cx="42" cy="42" r="34" fill="#FFFFFF" fillOpacity="0.52" stroke="#FFB41D" strokeWidth="7" />
        <circle cx="42" cy="42" r="27" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.7" />
        <path d="M26 32 A20 20 0 0 1 48 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.85" />
        <rect
          x="65"
          y="65"
          width="14"
          height="46"
          rx="7"
          transform="rotate(-45 65 65)"
          fill="#FFB41D"
          stroke="#FFF5DE"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  </div>
);

export const TargetIllustration: React.FC = () => (
  <div className="relative w-full max-w-[260px] aspect-square flex items-center justify-center select-none" aria-hidden="true">
    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFD581]/55 to-[#FFB41D]/20 blur-2xl" />
    <svg viewBox="0 0 260 260" className="relative w-full h-full drop-shadow-[0_18px_28px_rgba(180,124,24,0.18)]">
      <defs>
        <linearGradient id="targetGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC146" />
          <stop offset="100%" stopColor="#FFB41D" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="224" rx="72" ry="12" fill="#E3B15B" fillOpacity="0.24" />
      <circle cx="122" cy="126" r="82" fill="#FFC146" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="122" cy="126" r="60" fill="#FFFAF0" />
      <circle cx="122" cy="126" r="40" fill="#FFD581" />
      <circle cx="122" cy="126" r="20" fill="url(#targetGold)" />
      <circle cx="122" cy="126" r="7" fill="#FFFAF0" />

      {/* Dart Arrow */}
      <g transform="translate(122, 126) rotate(-38)">
        <line x1="0" y1="0" x2="92" y2="0" stroke="#785630" strokeWidth="5" strokeLinecap="round" />
        <polygon points="72,-12 96,-14 86,0 96,14 72,12 78,0" fill="#FFB41D" stroke="#FFFDF7" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="5" fill="#2D2114" />
      </g>
    </svg>
  </div>
);

export const ChecklistIllustration: React.FC = () => (
  <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center shrink-0 select-none" aria-hidden="true">
    <div className="absolute inset-1 rounded-full bg-[#FFD581]/45 blur-xl" />
    <svg viewBox="0 0 160 160" className="relative w-full h-full drop-shadow-[0_14px_22px_rgba(180,124,24,0.16)]">
      <g transform="translate(26, 16) rotate(-6)">
        <rect x="0" y="12" width="96" height="118" rx="16" fill="#FFFAF0" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="26" y="4" width="44" height="16" rx="8" fill="#FFB41D" />
        <circle cx="48" cy="10" r="3" fill="#FFFAF0" />

        {/* Check items */}
        <rect x="16" y="34" width="16" height="16" rx="5" fill="#FFEECD" />
        <path d="M20 42 L23 45 L29 38" fill="none" stroke="#FFB41D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="39" width="42" height="6" rx="3" fill="#D9B67C" fillOpacity="0.55" />

        <rect x="16" y="60" width="16" height="16" rx="5" fill="#FFEECD" />
        <path d="M20 68 L23 71 L29 64" fill="none" stroke="#FFB41D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="65" width="36" height="6" rx="3" fill="#D9B67C" fillOpacity="0.55" />

        <rect x="16" y="86" width="16" height="16" rx="5" fill="#FFEECD" />
        <path d="M20 94 L23 97 L29 90" fill="none" stroke="#FFB41D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="91" width="44" height="6" rx="3" fill="#D9B67C" fillOpacity="0.55" />
      </g>

      {/* Floating seal */}
      <circle cx="118" cy="116" r="22" fill="#FFC146" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M109 116 L115 122 L127 110" fill="none" stroke="#FFFAF0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const ReportIllustration: React.FC = () => (
  <div className="relative w-full max-w-[260px] aspect-square flex items-center justify-center select-none" aria-hidden="true">
    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFD581]/50 to-[#FFC146]/20 blur-2xl" />
    <svg viewBox="0 0 260 260" className="relative w-full h-full drop-shadow-[0_18px_32px_rgba(180,124,24,0.16)]">
      {/* Back sheet */}
      <g transform="translate(70, 34) rotate(-8)">
        <rect width="128" height="164" rx="18" fill="#FFEECD" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>
      {/* Front sheet */}
      <g transform="translate(68, 44) rotate(5)">
        <rect width="132" height="168" rx="18" fill="#FFFAF0" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="22" y="24" width="56" height="10" rx="5" fill="#FFD581" />
        <rect x="22" y="48" width="88" height="8" rx="4" fill="#E6C999" fillOpacity="0.55" />
        <rect x="22" y="66" width="76" height="8" rx="4" fill="#E6C999" fillOpacity="0.55" />
        <rect x="22" y="84" width="84" height="8" rx="4" fill="#E6C999" fillOpacity="0.55" />
        <rect x="22" y="106" width="60" height="8" rx="4" fill="#E6C999" fillOpacity="0.45" />
        <rect x="22" y="128" width="44" height="18" rx="6" fill="#FFEECD" />
      </g>
      {/* Golden check seal */}
      <circle cx="176" cy="176" r="30" fill="#FFC146" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M164 176 L172 184 L189 167" fill="none" stroke="#FFFAF0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);
