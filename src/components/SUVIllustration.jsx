export default function SUVIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 900 340"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Aurora GT SUV side profile illustration"
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2c2c34" />
          <stop offset="55%" stopColor="#141419" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <linearGradient id="goldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a9822b" />
          <stop offset="50%" stopColor="#f3d576" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
        <linearGradient id="glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3a4a52" />
          <stop offset="100%" stopColor="#0e1519" />
        </linearGradient>
        <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#39ffe0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#39ffe0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="headlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="100%" stopColor="#f3d576" />
        </linearGradient>
      </defs>

      <ellipse cx="450" cy="304" rx="390" ry="24" fill="url(#groundShadow)" />

      <circle cx="210" cy="250" r="62" fill="url(#wheelGlow)" />
      <circle cx="670" cy="250" r="62" fill="url(#wheelGlow)" />

      {/* main body — taller cabin, higher hoodline for SUV proportions */}
      <path
        d="M50 258
           C 50 198, 90 178, 150 170
           L 180 128
           C 218 92, 278 64, 340 62
           L 580 62
           C 645 64, 700 90, 748 128
           L 800 170
           C 852 174, 876 200, 876 240
           L 876 258
           L 802 258
           L 802 234
           C 802 212, 786 198, 764 198
           L 690 198
           C 674 198, 662 210, 658 226
           L 650 258
           Z"
        fill="url(#bodyGrad)"
        stroke="url(#goldEdge)"
        strokeWidth="2.5"
      />

      {/* rocker cladding band — two-tone SUV trim */}
      <path
        d="M52 260 L 876 260 L 870 276 C 866 284 856 290 844 290 L 84 290 C 72 290 62 284 58 274 Z"
        fill="#0a0a0c"
        stroke="url(#goldEdge)"
        strokeWidth="1.5"
      />

      {/* wheel arch flare accents */}
      <path d="M148 260 C 148 284, 272 284, 272 260" fill="none" stroke="url(#goldEdge)" strokeWidth="2" opacity="0.55" />
      <path d="M608 260 C 608 284, 732 284, 732 260" fill="none" stroke="url(#goldEdge)" strokeWidth="2" opacity="0.55" />

      {/* greenhouse / windows */}
      <path
        d="M205 126 C 245 98 295 76 350 74 L 462 74 L 462 172 L 168 172 Z"
        fill="url(#glass)"
        stroke="#050506"
        strokeWidth="2"
      />
      <path
        d="M472 74 L 566 74 C 628 76 672 96 722 130 L 752 172 L 472 172 Z"
        fill="url(#glass)"
        stroke="#050506"
        strokeWidth="2"
      />

      <line x1="467" y1="74" x2="467" y2="172" stroke="url(#goldEdge)" strokeWidth="3" />

      <path d="M168 122 L 240 96" stroke="#7dffef" strokeWidth="2" strokeOpacity="0.5" />
      <path d="M515 96 L 605 116" stroke="#7dffef" strokeWidth="2" strokeOpacity="0.4" />

      {/* roof rails — key SUV visual cue */}
      <rect x="358" y="56" width="230" height="6" rx="3" fill="url(#goldEdge)" opacity="0.75" />
      <rect x="378" y="46" width="16" height="10" rx="3" fill="url(#goldEdge)" opacity="0.6" />
      <rect x="540" y="46" width="16" height="10" rx="3" fill="url(#goldEdge)" opacity="0.6" />

      {/* beltline chrome strip */}
      <rect x="120" y="174" width="620" height="9" rx="4" fill="url(#goldEdge)" opacity="0.85" />

      {/* lights */}
      <path d="M85 202 C 100 194 132 190 158 192 L 152 214 C 126 214 100 216 82 222 Z" fill="url(#headlight)" opacity="0.95" />
      <path d="M812 206 C 828 206 842 212 850 220 L 838 234 C 824 228 812 226 803 226 Z" fill="#ff5a5a" opacity="0.8" />

      <g>
        <circle cx="210" cy="250" r="50" fill="#0a0a0c" stroke="url(#goldEdge)" strokeWidth="4" />
        <circle cx="210" cy="250" r="26" fill="#141419" stroke="url(#goldEdge)" strokeWidth="2.5" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={`spoke-l-${deg}`}
            x1="210"
            y1="250"
            x2={210 + 26 * Math.cos((deg * Math.PI) / 180)}
            y2={250 + 26 * Math.sin((deg * Math.PI) / 180)}
            stroke="#d4af37"
            strokeWidth="3"
          />
        ))}
      </g>
      <g>
        <circle cx="670" cy="250" r="50" fill="#0a0a0c" stroke="url(#goldEdge)" strokeWidth="4" />
        <circle cx="670" cy="250" r="26" fill="#141419" stroke="url(#goldEdge)" strokeWidth="2.5" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={`spoke-r-${deg}`}
            x1="670"
            y1="250"
            x2={670 + 26 * Math.cos((deg * Math.PI) / 180)}
            y2={250 + 26 * Math.sin((deg * Math.PI) / 180)}
            stroke="#d4af37"
            strokeWidth="3"
          />
        ))}
      </g>
    </svg>
  )
}
