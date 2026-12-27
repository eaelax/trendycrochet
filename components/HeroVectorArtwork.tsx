export default function HeroVectorArtwork() {
  return (
    <div className="relative w-full flex items-center justify-end">
      <svg
        viewBox="0 0 680 245"
        preserveAspectRatio="xMaxYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Vector illustration of crocheted beanie, multicolor granny square, sunflower coaster, amigurumi bear, yarn balls, crochet hook, and $2 instant download promotion"
        className="w-full max-w-[630px] max-h-[220px] h-auto block select-none"
      >
        <defs>
          <linearGradient id="heroBlobGrad" x1="36" y1="10" x2="670" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#EFF6FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="yarnGrad" x1="56" y1="120" x2="146" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="coralYarnGrad" x1="242" y1="150" x2="296" y2="204" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="55%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>

          <linearGradient id="beanieCrownGrad" x1="-50" y1="-55" x2="50" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          <linearGradient id="beanieBrimGrad" x1="-54" y1="10" x2="54" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>

          <linearGradient id="amigurumiGrad" x1="-45" y1="-60" x2="45" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          <linearGradient id="hookMetalGrad" x1="56" y1="138" x2="218" y2="288" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          <linearGradient id="promoRibbonGrad" x1="520" y1="10" x2="674" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>

          <pattern id="craftDotGrid" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="#93C5FD" fillOpacity="0.45" />
          </pattern>

          <filter id="cardDropShadow" x="-15%" y="-15%" width="135%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0F172A" floodOpacity="0.10" />
          </filter>

          <filter id="floatShadow" x="-20%" y="-20%" width="145%" height="150%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E3A8A" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Ambient Organic Backdrop & Architectural Dot Grid (Flush Right Edge) */}
        <path
          d="M42 96C26 42 108 12 246 14C376 16 446 6 558 14C642 20 678 66 670 138C662 208 588 236 448 234C294 232 62 158 42 96Z"
          fill="url(#heroBlobGrad)"
        />
        <rect x="20" y="22" width="128" height="88" rx="14" fill="url(#craftDotGrid)" />
        <rect x="526" y="134" width="144" height="92" rx="14" fill="url(#craftDotGrid)" />

        {/* Flowing Vector Yarn Thread Across Wider Canvas Ending Flush Right */}
        <path
          d="M16 196C68 206 102 170 156 174C220 180 256 226 356 222C448 218 508 182 586 192C626 198 656 186 676 170"
          stroke="#60A5FA"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M32 208C88 216 130 188 188 192C258 198 294 234 390 228C480 222 538 194 618 200C642 202 660 198 676 194"
          stroke="#2563EB"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="6 6"
          opacity="0.45"
        />

        {/* Upper-Left-Center: Crocheted Ribbed Beanie Hat with Yarn Pom-Pom */}
        <g transform="translate(198, 76) rotate(-8) scale(0.84)" filter="url(#floatShadow)">
          <g transform="translate(0, -50)">
            <circle cx="0" cy="0" r="15" fill="#FDE68A" />
            <circle cx="-10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="0" cy="-11" r="7" fill="#FFFBEB" />
            <circle cx="-7" cy="8" r="6.5" fill="#FCD34D" />
            <circle cx="8" cy="7" r="6.5" fill="#FCD34D" />
            <path d="M-7 -3L7 3M-6 4L6 -4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
          </g>

          <path d="M-46 16C-46 -22 -24 -42 0 -42C24 -42 46 -22 46 16H-46Z" fill="url(#beanieCrownGrad)" />
          <path d="M-28 14C-26 -14 -16 -34 -6 -40" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M-12 14C-10 -14 -6 -32 -2 -41" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.32" />
          <path d="M0 14V-41" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.75" />
          <path d="M13 14C11 -14 7 -32 2 -41" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.32" />
          <path d="M29 14C27 -14 17 -34 6 -40" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
          <path
            d="M-22 -10L-18 -6L-14 -10M-5 -16L0 -12L5 -16M15 -10L19 -6L23 -10"
            stroke="#ECFDF5"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.8"
          />
          <rect x="-52" y="10" width="104" height="28" rx="13" fill="url(#beanieBrimGrad)" />
          <path
            d="M-38 14V34M-24 13V35M-10 13V35M4 13V35M18 13V35M32 14V34"
            stroke="#6EE7B7"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </g>

        {/* Centerpiece: Multicolor Crocheted Granny Square with Scalloped Shell Border */}
        <g transform="translate(362, 108) rotate(5) scale(0.84)" filter="url(#cardDropShadow)">
          <g fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="1">
            <circle cx="-36" cy="-54" r="11" />
            <circle cx="-12" cy="-54" r="11" />
            <circle cx="12" cy="-54" r="11" />
            <circle cx="36" cy="-54" r="11" />
            <circle cx="-36" cy="54" r="11" />
            <circle cx="-12" cy="54" r="11" />
            <circle cx="12" cy="54" r="11" />
            <circle cx="36" cy="54" r="11" />
            <circle cx="-54" cy="-36" r="11" />
            <circle cx="-54" cy="-12" r="11" />
            <circle cx="-54" cy="12" r="11" />
            <circle cx="-54" cy="36" r="11" />
            <circle cx="54" cy="-36" r="11" />
            <circle cx="54" cy="-12" r="11" />
            <circle cx="54" cy="12" r="11" />
            <circle cx="54" cy="36" r="11" />
            <circle cx="-50" cy="-50" r="12" />
            <circle cx="50" cy="-50" r="12" />
            <circle cx="-50" cy="50" r="12" />
            <circle cx="50" cy="50" r="12" />
          </g>
          <rect x="-54" y="-54" width="108" height="108" rx="18" fill="#FFFBEB" />
          <rect x="-48" y="-48" width="96" height="96" rx="15" fill="#EF4444" />
          <g fill="#FCA5A5" opacity="0.55">
            <rect x="-40" y="-44" width="18" height="7" rx="3.5" />
            <rect x="-9" y="-44" width="18" height="7" rx="3.5" />
            <rect x="22" y="-44" width="18" height="7" rx="3.5" />
            <rect x="-40" y="37" width="18" height="7" rx="3.5" />
            <rect x="-9" y="37" width="18" height="7" rx="3.5" />
            <rect x="22" y="37" width="18" height="7" rx="3.5" />
            <rect x="-44" y="-28" width="7" height="18" rx="3.5" />
            <rect x="-44" y="10" width="7" height="18" rx="3.5" />
            <rect x="37" y="-28" width="7" height="18" rx="3.5" />
            <rect x="37" y="10" width="7" height="18" rx="3.5" />
          </g>
          <rect x="-34" y="-34" width="68" height="68" rx="12" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2.5" />
          <rect x="-20" y="-20" width="40" height="40" rx="9" fill="#2563EB" stroke="#FFFBEB" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="11" fill="#60A5FA" />
          <circle cx="0" cy="0" r="5" fill="#FFFBEB" />
        </g>

        {/* Lower-Center-Left: Coral-Rose Ball of Wool */}
        <g filter="url(#floatShadow)">
          <circle cx="268" cy="178" r="27" fill="url(#coralYarnGrad)" />
          <path d="M245 168C258 157 280 157 291 168" stroke="#FDA4AF" strokeWidth="2.3" strokeLinecap="round" opacity="0.85" />
          <path d="M243 178C258 166 280 168 293 179" stroke="#FFE4E6" strokeWidth="2.1" strokeLinecap="round" opacity="0.75" />
          <path d="M246 189C259 179 278 179 290 189" stroke="#FDA4AF" strokeWidth="2.3" strokeLinecap="round" opacity="0.8" />
          <path d="M258 153C249 168 250 190 262 203" stroke="#FFE4E6" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <path d="M275 152C266 168 267 190 278 203" stroke="#FDA4AF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Lower-Center-Right: Crocheted Flower Coaster */}
        <g transform="translate(454, 178) rotate(-6) scale(0.84)" filter="url(#floatShadow)">
          <g fill="#14B8A6">
            <circle cx="0" cy="-27" r="10.5" />
            <circle cx="15.9" cy="-21.8" r="10.5" />
            <circle cx="25.7" cy="-8.3" r="10.5" />
            <circle cx="25.7" cy="8.3" r="10.5" />
            <circle cx="15.9" cy="21.8" r="10.5" />
            <circle cx="0" cy="27" r="10.5" />
            <circle cx="-15.9" cy="21.8" r="10.5" />
            <circle cx="-25.7" cy="8.3" r="10.5" />
            <circle cx="-25.7" cy="-8.3" r="10.5" />
            <circle cx="-15.9" cy="-21.8" r="10.5" />
          </g>
          <circle cx="0" cy="0" r="24" fill="#0D9488" />
          <circle cx="0" cy="0" r="18" fill="#FEF3C7" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="0" cy="0" r="11" fill="#F59E0B" />
        </g>

        {/* Right Lower: Crocheted Amigurumi Bear Plushie */}
        <g transform="translate(592, 166) rotate(-3) scale(0.8)" filter="url(#floatShadow)">
          <circle cx="-27" cy="-46" r="13" fill="#D97706" />
          <circle cx="-27" cy="-46" r="7" fill="#FDE68A" />
          <circle cx="27" cy="-46" r="13" fill="#D97706" />
          <circle cx="27" cy="-46" r="7" fill="#FDE68A" />
          <ellipse cx="-34" cy="22" rx="13" ry="18" transform="rotate(24 -34 22)" fill="#D97706" />
          <ellipse cx="34" cy="22" rx="13" ry="18" transform="rotate(-24 34 22)" fill="#D97706" />
          <ellipse cx="-20" cy="54" rx="14" ry="11" fill="#B45309" />
          <ellipse cx="-20" cy="54" rx="8" ry="6" fill="#FDE68A" />
          <ellipse cx="20" cy="54" rx="14" ry="11" fill="#B45309" />
          <ellipse cx="20" cy="54" rx="8" ry="6" fill="#FDE68A" />
          <ellipse cx="0" cy="28" rx="34" ry="30" fill="url(#amigurumiGrad)" />
          <ellipse cx="0" cy="30" rx="20" ry="18" fill="#FEF3C7" opacity="0.85" />
          <ellipse cx="0" cy="-20" rx="38" ry="33" fill="url(#amigurumiGrad)" />
          <path
            d="M-24 -36Q-12 -33 0 -36Q12 -33 24 -36M-30 -24Q-15 -21 0 -24Q15 -21 30 -24M-24 22Q0 26 24 22M-26 36Q0 40 26 36"
            stroke="#92400E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 4"
            strokeOpacity="0.35"
          />
          <rect x="-28" y="4" width="56" height="12" rx="6" fill="#2563EB" />
          <path d="M12 10L24 26L14 29L4 12Z" fill="#1D4ED8" />
          <ellipse cx="0" cy="-12" rx="15" ry="11" fill="#FFFBEB" />
          <ellipse cx="0" cy="-15" rx="5.5" ry="4" fill="#451A03" />
          <path d="M0 -11V-7M-5 -6Q0 -3 5 -6" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
          <circle cx="-15" cy="-23" r="4" fill="#0F172A" />
          <circle cx="-16.2" cy="-24.2" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="-23" r="4" fill="#0F172A" />
          <circle cx="13.8" cy="-24.2" r="1.4" fill="#FFFFFF" />
          <ellipse cx="-22" cy="-14" rx="5" ry="3" fill="#FB7185" opacity="0.6" />
          <ellipse cx="22" cy="-14" rx="5" ry="3" fill="#FB7185" opacity="0.6" />
        </g>

        {/* Foreground Left: Tactile Vector Yarn Ball & Crochet Hook */}
        <g filter="url(#floatShadow)">
          <g transform="rotate(-34 98 160)">
            <rect x="18" y="153" width="84" height="14" rx="7" fill="#0F172A" />
            <rect x="27" y="157" width="40" height="3.5" rx="1.75" fill="#334155" />
            <rect x="102" y="157" width="66" height="6" rx="3" fill="url(#hookMetalGrad)" />
            <path
              d="M166 157H175C179.5 157 182 160 178.5 163.5C176 165.5 171.5 164.5 170.5 161.5"
              stroke="#94A3B8"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <circle cx="98" cy="160" r="44" fill="url(#yarnGrad)" />
          <path d="M61 143C78 126 115 126 136 143" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M56 158C80 140 117 142 141 160" stroke="#DBEAFE" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
          <path d="M61 174C83 158 115 158 136 174" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M81 120C66 142 68 179 86 201" stroke="#DBEAFE" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
          <path d="M103 116C90 142 92 179 109 203" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M124 125C114 147 114 177 127 194" stroke="#60A5FA" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Top-Right: $2.00 Promo Stamp Aligned Flush with Grid Right Edge */}
        <g transform="rotate(2.5 597 60)" filter="url(#floatShadow)">
          <rect
            x="520"
            y="10"
            width="154"
            height="102"
            rx="18"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          <path
            d="M520 28C520 18.0589 528.059 10 538 10H656C665.941 10 674 18.0589 674 28V38H520V28Z"
            fill="url(#promoRibbonGrad)"
          />
          <text
            x="597"
            y="28"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Outfit, sans-serif"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            SAVE 60% TODAY
          </text>

          <text
            x="560"
            y="77"
            textAnchor="middle"
            fill="#2563EB"
            fontFamily="JetBrains Mono, monospace"
            fontSize="35"
            fontWeight="800"
          >
            $2
          </text>

          <text
            x="628"
            y="62"
            textAnchor="middle"
            fill="#DC2626"
            fontFamily="JetBrains Mono, monospace"
            fontSize="14"
            fontWeight="700"
            textDecoration="line-through"
          >
            $5.00
          </text>
          <text
            x="628"
            y="78"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="Outfit, sans-serif"
            fontSize="10.5"
            fontWeight="700"
          >
            INSTANT
          </text>

          <line x1="536" y1="88" x2="658" y2="88" stroke="#F1F5F9" strokeWidth="1.5" />
          <text
            x="597"
            y="102"
            textAnchor="middle"
            fill="#059669"
            fontFamily="Outfit, sans-serif"
            fontSize="10.5"
            fontWeight="700"
          >
            Or Unlock Free in 30s
          </text>
        </g>

        {/* Subtle Decorative Vector Stitch Spark/Plus Accents */}
        <path d="M510 124V134M505 129H515" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M64 60V69M59.5 64.5H68.5" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="654" cy="134" r="3.8" fill="#DC2626" fillOpacity="0.75" />
        <circle cx="114" cy="92" r="4" fill="#059669" fillOpacity="0.75" />
      </svg>
    </div>
  );
}
