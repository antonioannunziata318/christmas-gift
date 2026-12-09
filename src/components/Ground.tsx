function PineTree({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 160" aria-hidden="true">
      <rect x="44" y="132" width="12" height="22" fill="#3b2416" />
      <path d="M50 4 L82 58 L64 56 L90 98 L68 96 L96 138 L4 138 L32 96 L10 98 L36 56 L18 58 Z" fill="#123d2a" />
      {/* snow caps */}
      <path d="M50 4 L64 28 Q57 33 50 27 Q43 33 36 28 Z" fill="#f4f8ff" />
      <path d="M36 56 Q50 64 64 56 L70 66 Q60 72 50 66 Q40 72 30 66 Z" fill="#e8f0ff" opacity="0.9" />
      <path d="M32 96 Q50 106 68 96 L76 108 Q62 116 50 108 Q38 116 24 108 Z" fill="#e8f0ff" opacity="0.85" />
      <circle cx="50" cy="6" r="5" fill="#ffd970" className="tree-star" />
    </svg>
  )
}

/** Snowy hills along the bottom edge with two small pine trees. */
export function Ground() {
  return (
    <div className="ground" aria-hidden="true">
      <PineTree className="ground__tree ground__tree--left" />
      <PineTree className="ground__tree ground__tree--right" />
      <svg className="ground__hills" viewBox="0 0 1000 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="snowFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6f9ff" />
            <stop offset="1" stopColor="#c9d6ee" />
          </linearGradient>
        </defs>
        <path d="M0 70 Q120 30 260 62 T540 58 T820 50 T1000 64 V120 H0 Z" fill="#b9c8e6" opacity="0.55" />
        <path d="M0 88 Q160 52 330 82 T680 78 T1000 84 V120 H0 Z" fill="url(#snowFill)" />
      </svg>
    </div>
  )
}
