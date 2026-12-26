export default function HeroVectorArtwork() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <svg
        viewBox="0 0 540 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Vector illustration of crocheted beanie, multicolor granny square, amigurumi plushie, yarn balls, crochet hook, and $2 instant download promotion"
        className="w-full h-auto max-w-[520px] select-none overflow-visible"
      >
        <defs>
          <linearGradient id="heroBlobGrad" x1="60" y1="20" x2="480" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#EFF6FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="yarnGrad" x1="78" y1="196" x2="188" y2="306" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="coralYarnGrad" x1="218" y1="222" x2="278" y2="284" gradientUnits="userSpaceOnUse">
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

          <linearGradient id="promoRibbonGrad" x1="348" y1="16" x2="498" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>

          <pattern id="craftDotGrid" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#93C5FD" fillOpacity="0.45" />
          </pattern>

          <filter id="cardDropShadow" x="-15%" y="-15%" width="135%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0F172A" floodOpacity="0.10" />
          </filter>

          <filter id="floatShadow" x="-20%" y="-20%" width="145%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#1E3A8A" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Ambient Organic Backdrop & Architectural Dot Grid */}
        <path
          d="M78 136C64 68 122 22 214 26C296 30 336 12 406 28C480 45 508 118 492 198C476 278 418 326 322 324C224 322 94 214 78 136Z"
          fill="url(#heroBlobGrad)"
        />
        <rect x="44" y="42" width="132" height="114" rx="16" fill="url(#craftDotGrid)" />
        <rect x="372" y="200" width="126" height="108" rx="16" fill="url(#craftDotGrid)" />

        {/* Flowing Vector Yarn Thread Across Background */}
        <path
          d="M28 282C66 292 86 248 122 250C172 254 198 318 278 314C348 310 388 266 446 274C478 278 502 264 516 244"
          stroke="#60A5FA"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M42 296C84 304 114 270 156 274C212 280 236 328 312 322C384 316 426 280 486 286"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 7"
          opacity="0.45"
        />

        {/* Middle Left: Crocheted Ribbed Beanie Hat with Yarn Pom-Pom */}
        <g transform="translate(182, 102) rotate(-9)" filter="url(#floatShadow)">
          {/* Fluffy Stitched Pom-Pom */}
          <g transform="translate(0, -50)">
            <circle cx="0" cy="0" r="15" fill="#FDE68A" />
            <circle cx="-10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="10" cy="-4" r="7" fill="#FEF3C7" />
            <circle cx="0" cy="-11" r="7" fill="#FFFBEB" />
            <circle cx="-7" cy="8" r="6.5" fill="#FCD34D" />
            <circle cx="8" cy="7" r="6.5" fill="#FCD34D" />
            <path d="M-7 -3L7 3M-6 4L6 -4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
          </g>

          {/* Dome Crown */}
          <path
            d="M-46 16C-46 -22 -24 -42 0 -42C24 -42 46 -22 46 16H-46Z"
            fill="url(#beanieCrownGrad)"
          />

          {/* Crocheted Vertical Rib Channels */}
          <path d="M-28 14C-26 -14 -16 -34 -6 -40" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M-12 14C-10 -14 -6 -32 -2 -41" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.32" />
          <path d="M0 14V-41" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.75" />
          <path d="M13 14C11 -14 7 -32 2 -41" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.32" />
          <path d="M29 14C27 -14 17 -34 6 -40" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />

          {/* Subtle Knit/Crochet V-Stitches */}
          <path
            d="M-22 -10L-18 -6L-14 -10M-5 -16L0 -12L5 -16M15 -10L19 -6L23 -10"
            stroke="#ECFDF5"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.8"
          />

          {/* Folded Ribbed Crochet Brim */}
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
        <g transform="translate(286, 148) rotate(5)" filter="url(#cardDropShadow)">
          {/* Scalloped Outer Crochet Shell Border */}
          <g fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="1">
            {/* Top & Bottom Shells */}
            <circle cx="-36" cy="-54" r="11" />
            <circle cx="-12" cy="-54" r="11" />
            <circle cx="12" cy="-54" r="11" />
            <circle cx="36" cy="-54" r="11" />
            <circle cx="-36" cy="54" r="11" />
            <circle cx="-12" cy="54" r="11" />
            <circle cx="12" cy="54" r="11" />
            <circle cx="36" cy="54" r="11" />
            {/* Left & Right Shells */}
            <circle cx="-54" cy="-36" r="11" />
            <circle cx="-54" cy="-12" r="11" />
            <circle cx="-54" cy="12" r="11" />
            <circle cx="-54" cy="36" r="11" />
            <circle cx="54" cy="-36" r="11" />
            <circle cx="54" cy="-12" r="11" />
            <circle cx="54" cy="12" r="11" />
            <circle cx="54" cy="36" r="11" />
            {/* Corner Shells */}
            <circle cx="-50" cy="-50" r="12" />
            <circle cx="50" cy="-50" r="12" />
            <circle cx="-50" cy="50" r="12" />
            <circle cx="50" cy="50" r="12" />
          </g>

          {/* Cream Base Backing */}
          <rect x="-54" y="-54" width="108" height="108" rx="18" fill="#FFFBEB" />

          {/* Outer Granny Round — Coral Red 3-Stitch Clusters */}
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

          {/* Middle Granny Round — Sunny Marigold Yarn */}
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

          {/* Inner Granny Round — Cobalt Blue */}
          <rect x="-20" y="-20" width="40" height="40" rx="9" fill="#2563EB" stroke="#FFFBEB" strokeWidth="2.5" />

          {/* Center Crocheted Rosette Ring */}
          <circle cx="0" cy="0" r="11" fill="#60A5FA" />
          <circle cx="0" cy="0" r="5" fill="#FFFBEB" />
          <circle cx="0" cy="0" r="14" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="2.5 3.5" />
        </g>

        {/* Middle-Lower: Smaller Coral-Rose Ball of Wool */}
        <g filter="url(#floatShadow)">
          <circle cx="246" cy="252" r="31" fill="url(#coralYarnGrad)" />
          <circle cx="246" cy="252" r="31" stroke="#881337" strokeWidth="1.2" strokeOpacity="0.25" />
          <path d="M220 240C234 228 260 228 272 240" stroke="#FDA4AF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
          <path d="M217 252C234 238 260 240 275 253" stroke="#FFE4E6" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
          <path d="M221 264C236 253 258 253 271 264" stroke="#FDA4AF" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
          <path d="M235 223C224 240 225 266 239 281" stroke="#FFE4E6" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
          <path d="M254 222C244 240 245 266 257 281" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Middle-Right: Crocheted Amigurumi Bear Plushie */}
        <g transform="translate(394, 224) rotate(-3)" filter="url(#floatShadow)">
          {/* Crocheted Ears */}
          <circle cx="-27" cy="-46" r="13" fill="#D97706" />
          <circle cx="-27" cy="-46" r="7" fill="#FDE68A" />
          <circle cx="27" cy="-46" r="13" fill="#D97706" />
          <circle cx="27" cy="-46" r="7" fill="#FDE68A" />

          {/* Crocheted Arms */}
          <ellipse cx="-34" cy="22" rx="13" ry="18" transform="rotate(24 -34 22)" fill="#D97706" />
          <ellipse cx="34" cy="22" rx="13" ry="18" transform="rotate(-24 34 22)" fill="#D97706" />

          {/* Crocheted Feet */}
          <ellipse cx="-20" cy="54" rx="14" ry="11" fill="#B45309" />
          <ellipse cx="-20" cy="54" rx="8" ry="6" fill="#FDE68A" />
          <ellipse cx="20" cy="54" rx="14" ry="11" fill="#B45309" />
          <ellipse cx="20" cy="54" rx="8" ry="6" fill="#FDE68A" />

          {/* Chubby Crocheted Body */}
          <ellipse cx="0" cy="28" rx="34" ry="30" fill="url(#amigurumiGrad)" />
          <ellipse cx="0" cy="30" rx="20" ry="18" fill="#FEF3C7" opacity="0.85" />

          {/* Crocheted Head */}
          <ellipse cx="0" cy="-20" rx="38" ry="33" fill="url(#amigurumiGrad)" />

          {/* Horizontal Single-Crochet Stitch Texture Arcs */}
          <path
            d="M-24 -36Q-12 -33 0 -36Q12 -33 24 -36M-30 -24Q-15 -21 0 -24Q15 -21 30 -24M-24 22Q0 26 24 22M-26 36Q0 40 26 36"
            stroke="#92400E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 4"
            strokeOpacity="0.35"
          />

          {/* Cozy Crocheted Cobalt Scarf */}
          <rect x="-28" y="4" width="56" height="12" rx="6" fill="#2563EB" />
          <path d="M12 10L24 26L14 29L4 12Z" fill="#1D4ED8" />
          <path d="M-20 10H20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />

          {/* Embroidered Muzzle, Eyes & Cheeks */}
          <ellipse cx="0" cy="-12" rx="15" ry="11" fill="#FFFBEB" />
          <ellipse cx="0" cy="-15" rx="5.5" ry="4" fill="#451A03" />
          <path d="M0 -11V-7M-5 -6Q0 -3 5 -6" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />

          {/* Safety Eyes + Highlights */}
          <circle cx="-15" cy="-23" r="4" fill="#0F172A" />
          <circle cx="-16.2" cy="-24.2" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="-23" r="4" fill="#0F172A" />
          <circle cx="13.8" cy="-24.2" r="1.4" fill="#FFFFFF" />

          {/* Rosy Cheeks */}
          <ellipse cx="-22" cy="-14" rx="5" ry="3" fill="#FB7185" opacity="0.6" />
          <ellipse cx="22" cy="-14" rx="5" ry="3" fill="#FB7185" opacity="0.6" />
        </g>

        {/* Foreground Left: Tactile Vector Yarn Ball & Crochet Hook */}
        <g filter="url(#floatShadow)">
          {/* Crochet Hook Diagonal Behind/Across Yarn */}
          <g transform="rotate(-34 128 242)">
            {/* Ergonomic Handle */}
            <rect x="34" y="234" width="96" height="16" rx="8" fill="#0F172A" />
            <rect x="44" y="238" width="46" height="4" rx="2" fill="#334155" />
            {/* Aluminum Shaft & Hook Tip */}
            <rect x="130" y="238.5" width="76" height="7" rx="3.5" fill="url(#hookMetalGrad)" />
            <path
              d="M204 238.5H214C219 238.5 222 242 218 246C215 248.5 210 247 209 243.5"
              stroke="#94A3B8"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Main Wound Yarn Skein / Ball */}
          <circle cx="128" cy="242" r="52" fill="url(#yarnGrad)" />
          <circle cx="128" cy="242" r="52" stroke="#1E3A8A" strokeWidth="1.5" strokeOpacity="0.25" />

          {/* Overlapping Yarn Strand Curves */}
          <path
            d="M84 222C104 202 148 202 172 222"
            stroke="#93C5FD"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M78 240C106 218 150 220 178 242"
            stroke="#DBEAFE"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M84 258C110 240 148 240 172 258"
            stroke="#60A5FA"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M108 194C90 220 92 264 114 290"
            stroke="#DBEAFE"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M134 190C118 220 120 264 140 292"
            stroke="#93C5FD"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M158 200C146 226 146 262 162 282"
            stroke="#60A5FA"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>

        {/* Foreground Top-Right: Editorial $2.00 Holiday Promo Stamp */}
        <g transform="rotate(4 434 78)" filter="url(#floatShadow)">
          <rect
            x="356"
            y="18"
            width="156"
            height="118"
            rx="22"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          {/* Festive Red Ribbon Top */}
          <path
            d="M356 40C356 27.8497 365.85 18 378 18H490C502.15 18 512 27.8497 512 40V50H356V40Z"
            fill="url(#promoRibbonGrad)"
          />
          <text
            x="434"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Outfit, sans-serif"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            SAVE 60% TODAY
          </text>

          {/* Bold $2 Price Graphic */}
          <text
            x="398"
            y="95"
            textAnchor="middle"
            fill="#2563EB"
            fontFamily="JetBrains Mono, monospace"
            fontSize="40"
            fontWeight="800"
          >
            $2
          </text>

          {/* Strikethrough $5 + Instant PDF Label */}
          <text
            x="466"
            y="78"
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
            x="466"
            y="95"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="Outfit, sans-serif"
            fontSize="11"
            fontWeight="700"
          >
            INSTANT
          </text>

          <line x1="374" y1="108" x2="494" y2="108" stroke="#F1F5F9" strokeWidth="1.5" />
          <text
            x="434"
            y="124"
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
        <path d="M466 174V186M460 180H472" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M84 96V106M79 101H89" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="484" cy="214" r="4" fill="#DC2626" fillOpacity="0.75" />
        <circle cx="116" cy="142" r="4.5" fill="#059669" fillOpacity="0.75" />
      </svg>
    </div>
  );
}
