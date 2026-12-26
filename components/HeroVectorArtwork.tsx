export default function HeroVectorArtwork() {
  return (
    <div className="relative w-full flex items-center justify-end">
      <svg
        viewBox="0 0 640 330"
        preserveAspectRatio="xMaxYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Vector illustration of crocheted beanie, multicolor granny square, sunflower coaster, amigurumi bear, yarn balls, crochet hook, and $2 instant download promotion"
        className="w-full max-w-[625px] h-auto block select-none"
      >
        <defs>
          <linearGradient id="heroBlobGrad" x1="36" y1="16" x2="628" y2="316" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#EFF6FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="yarnGrad" x1="60" y1="180" x2="170" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="coralYarnGrad" x1="234" y1="216" x2="294" y2="278" gradientUnits="userSpaceOnUse">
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

          <linearGradient id="promoRibbonGrad" x1="472" y1="16" x2="632" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>

          <pattern id="craftDotGrid" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#93C5FD" fillOpacity="0.45" />
          </pattern>

          <filter id="cardDropShadow" x="-15%" y="-15%" width="135%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0F172A" floodOpacity="0.10" />
          </filter>

          <filter id="floatShadow" x="-20%" y="-20%" width="145%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#1E3A8A" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Ambient Organic Backdrop & Architectural Dot Grid (Flush Right Edge at x=634) */}
        <path
          d="M52 132C36 62 104 16 216 20C324 24 388 8 492 22C586 34 634 94 624 186C614 276 544 316 420 314C284 312 72 214 52 132Z"
          fill="url(#heroBlobGrad)"
        />
        <rect x="26" y="34" width="140" height="114" rx="16" fill="url(#craftDotGrid)" />
        <rect x="494" y="186" width="138" height="114" rx="16" fill="url(#craftDotGrid)" />

        {/* Flowing Vector Yarn Thread Across Wider Canvas Ending Flush Right */}
        <path
          d="M16 270C64 282 92 238 140 242C200 248 232 310 330 304C418 298 474 252 548 264C588 270 618 256 634 236"
          stroke="#60A5FA"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M32 284C84 294 122 258 176 264C244 272 276 320 368 312C454 304 510 268 584 276C606 278 622 274 634 268"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 7"
          opacity="0.45"
        />

        {/* Upper-Left: Crocheted Ribbed Beanie Hat with Yarn Pom-Pom */}
        <g transform="translate(194, 94) rotate(-8)" filter="url(#floatShadow)">
          <g transform="translate(0, -50)">
            <circle cx="0" cy="0" r="15" fill="#FDE68A" />
            <circle cx="-10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="0" cy="-11" r="7" fill="#FFFBEB" />
            <circle cx="-7" cy="8" r="6.5" fill="#FCD34D" />
            <circle cx="8" cy="7" r="6.5" fill="#FCD34D" />
            <path d="M-7 -3L7 3M-6 4L6 -4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
          </g>

          <path
            d="M-46 16C-46 -22 -24 -42 0 -42C24 -42 46 -22 46 16H-46Z"
            fill="url(#beanieCrownGrad)"
          />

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
          <rect x="-52" y="10" width="104" height="28" rx="13" stroke="#064E3B" strokeWidth="1.2" strokeOpacity="0.2" />
        </g>

        {/* Centerpiece: Multicolor Crocheted Granny Square with Scalloped Shell Border */}
        <g transform="translate(346, 134) rotate(5)" filter="url(#cardDropShadow)">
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
          <g fill="#FDE68A" opacity="0.7">
            <circle cx="-22" cy="-22" r="3" />
            <circle cx="0" cy="-24" r="3" />
            <circle cx="22" cy="-22" r="3" />
            <circle cx="-22" cy="22" r="3" />
            <circle cx="0" cy="24" r="3" />
            <circle cx="22" cy="22" r="3" />
            <circle cx="-24" cy="0" r="3" />
            <circle cx="24" cy="0" r="3" />
          </g>

          <rect x="-20" y="-20" width="40" height="40" rx="9" fill="#2563EB" stroke="#FFFBEB" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="11" fill="#60A5FA" />
          <circle cx="0" cy="0" r="5" fill="#FFFBEB" />
          <circle cx="0" cy="0" r="14" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="2.5 3.5" />
        </g>

        {/* Lower-Center-Left: Coral-Rose Ball of Wool */}
        <g filter="url(#floatShadow)">
          <circle cx="262" cy="246" r="31" fill="url(#coralYarnGrad)" />
          <circle cx="262" cy="246" r="31" stroke="#881337" strokeWidth="1.2" strokeOpacity="0.25" />
          <path d="M236 234C250 222 276 222 288 234" stroke="#FDA4AF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
          <path d="M233 246C250 232 276 234 291 247" stroke="#FFE4E6" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
          <path d="M237 258C252 247 274 247 287 258" stroke="#FDA4AF" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
          <path d="M251 217C240 234 241 260 255 275" stroke="#FFE4E6" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
          <path d="M270 216C260 234 261 260 273 275" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Lower-Center-Right: Crocheted Flower Coaster */}
        <g transform="translate(422, 244) rotate(-6)" filter="url(#floatShadow)">
          {/* 10 Scalloped Teal Crochet Petals */}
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
          <circle cx="0" cy="0" r="14.5" stroke="#B45309" strokeWidth="1.4" strokeDasharray="2 3" strokeOpacity="0.45" />
        </g>

        {/* Right Lower: Crocheted Amigurumi Bear Plushie (Balanced Toward Right Edge) */}
        <g transform="translate(556, 214) rotate(-3)" filter="url(#floatShadow)">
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
          <path d="M-20 10H20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />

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
          <g transform="rotate(-34 110 226)">
            <rect x="16" y="218" width="96" height="16" rx="8" fill="#0F172A" />
            <rect x="26" y="222" width="46" height="4" rx="2" fill="#334155" />
            <rect x="112" y="222.5" width="76" height="7" rx="3.5" fill="url(#hookMetalGrad)" />
            <path
              d="M186 222.5H196C201 222.5 204 226 200 230C197 232.5 192 231 191 227.5"
              stroke="#94A3B8"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <circle cx="110" cy="226" r="52" fill="url(#yarnGrad)" />
          <circle cx="110" cy="226" r="52" stroke="#1E3A8A" strokeWidth="1.5" strokeOpacity="0.25" />

          <path d="M66 206C86 186 130 186 154 206" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M60 224C88 202 132 204 160 226" stroke="#DBEAFE" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
          <path d="M66 242C92 224 130 224 154 242" stroke="#60A5FA" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M90 178C72 204 74 248 96 274" stroke="#DBEAFE" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M116 174C100 204 102 248 122 276" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M140 184C128 210 128 246 144 266" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Top-Right: $2.00 Promo Stamp Aligned Flush with Right Edge of Grid */}
        <g transform="rotate(3 552 75)" filter="url(#floatShadow)">
          <rect
            x="472"
            y="16"
            width="160"
            height="118"
            rx="22"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          <path
            d="M472 38C472 25.8497 481.85 16 494 16H610C622.15 16 632 25.8497 632 38V48H472V38Z"
            fill="url(#promoRibbonGrad)"
          />
          <text
            x="552"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Outfit, sans-serif"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            SAVE 60% TODAY
          </text>

          <text
            x="514"
            y="93"
            textAnchor="middle"
            fill="#2563EB"
            fontFamily="JetBrains Mono, monospace"
            fontSize="40"
            fontWeight="800"
          >
            $2
          </text>

          <text
            x="584"
            y="76"
            textAnchor="middle"
            fill="#DC2626"
            fontFamily="JetBrains Mono, monospace"
            fontSize="15"
            fontWeight="700"
            textDecoration="line-through"
          >
            $5.00
          </text>
          <text
            x="584"
            y="93"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="Outfit, sans-serif"
            fontSize="11"
            fontWeight="700"
          >
            INSTANT
          </text>

          <line x1="490" y1="106" x2="614" y2="106" stroke="#F1F5F9" strokeWidth="1.5" />
          <text
            x="552"
            y="122"
            textAnchor="middle"
            fill="#059669"
            fontFamily="Outfit, sans-serif"
            fontSize="11"
            fontWeight="700"
          >
            Or Unlock Free in 30s
          </text>
        </g>

        {/* Subtle Decorative Vector Stitch Spark/Plus Accents */}
        <path d="M474 166V178M468 172H480" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M72 88V98M67 93H77" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="622" cy="176" r="4" fill="#DC2626" fillOpacity="0.75" />
        <circle cx="104" cy="130" r="4.5" fill="#059669" fillOpacity="0.75" />
      </svg>
    </div>
  );
}
