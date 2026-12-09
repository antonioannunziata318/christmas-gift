import { useMemo, type AnimationEvent, type CSSProperties } from 'react'
import { createRandom } from '../lib/random'

const SPARKLE_COUNT = 24

interface GiftBoxProps {
  opening: boolean
  onOpen: () => void
  onOpened: () => void
}

function useSparkles() {
  return useMemo(() => {
    const random = createRandom(2512)
    return Array.from({ length: SPARKLE_COUNT }, (_, i) => {
      const angle = (i / SPARKLE_COUNT) * Math.PI * 2 + random() * 0.3
      const distance = 28 + random() * 30 // in vmin
      const size = 8 + random() * 12
      return {
        width: `${size.toFixed(1)}px`,
        height: `${size.toFixed(1)}px`,
        animationDelay: `${(0.15 + random() * 0.25).toFixed(2)}s`,
        '--dx': `${(Math.cos(angle) * distance).toFixed(1)}vmin`,
        '--dy': `${(Math.sin(angle) * distance - 6).toFixed(1)}vmin`,
      } as CSSProperties
    })
  }, [])
}

export function GiftBox({ opening, onOpen, onOpened }: GiftBoxProps) {
  const sparkles = useSparkles()

  const handleAnimationEnd = (event: AnimationEvent) => {
    if (event.animationName === 'gift-vanish' || event.animationName === 'gift-fade') onOpened()
  }

  return (
    <div className={`gift${opening ? ' gift--opening' : ''}`} onAnimationEnd={handleAnimationEnd}>
      <button
        type="button"
        className="gift__button"
        onClick={onOpen}
        aria-label="Apri il regalo"
        aria-disabled={opening}
      >
        <svg className="gift__svg" viewBox="0 0 200 210" aria-hidden="true">
          <defs>
            <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#5e0b1c" />
              <stop offset="0.45" stopColor="#8f1530" />
              <stop offset="1" stopColor="#4d0816" />
            </linearGradient>
            <linearGradient id="boxLid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a51c3a" />
              <stop offset="1" stopColor="#6d0e22" />
            </linearGradient>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8a6a1f" />
              <stop offset="0.3" stopColor="#f6e27a" />
              <stop offset="0.55" stopColor="#c99a2e" />
              <stop offset="0.8" stopColor="#fff2b0" />
              <stop offset="1" stopColor="#9c7424" />
            </linearGradient>
          </defs>

          <ellipse cx="100" cy="200" rx="78" ry="7" fill="#000" opacity="0.35" className="gift__shadow" />

          <g className="gift__body">
            <rect x="32" y="96" width="136" height="104" rx="4" fill="url(#boxBody)" />
            <rect x="91" y="96" width="18" height="104" fill="url(#gold)" />
            {/* subtle polka dots */}
            <g fill="#f6e27a" opacity="0.18">
              <circle cx="55" cy="125" r="3" />
              <circle cx="70" cy="165" r="3" />
              <circle cx="140" cy="120" r="3" />
              <circle cx="150" cy="175" r="3" />
              <circle cx="125" cy="150" r="3" />
              <circle cx="50" cy="185" r="3" />
            </g>
            <rect x="32" y="96" width="136" height="8" fill="#000" opacity="0.25" />
          </g>

          <g className="gift__lid">
            <rect x="24" y="72" width="152" height="28" rx="4" fill="url(#boxLid)" />
            <rect x="89" y="72" width="22" height="28" fill="url(#gold)" />
            {/* bow */}
            <path d="M100 70 C 78 38, 44 44, 52 64 C 58 78, 86 74, 100 70 Z" fill="url(#gold)" />
            <path d="M100 70 C 122 38, 156 44, 148 64 C 142 78, 114 74, 100 70 Z" fill="url(#gold)" />
            <path d="M100 70 C 86 58, 66 54, 62 62" stroke="#8a6a1f" strokeWidth="1.5" fill="none" opacity="0.6" />
            <path d="M100 70 C 114 58, 134 54, 138 62" stroke="#8a6a1f" strokeWidth="1.5" fill="none" opacity="0.6" />
            <path d="M98 72 L 84 96 L 92 94 L 96 100 Z" fill="url(#gold)" />
            <path d="M102 72 L 116 96 L 108 94 L 104 100 Z" fill="url(#gold)" />
            <ellipse cx="100" cy="70" rx="10" ry="8" fill="url(#gold)" stroke="#8a6a1f" strokeWidth="1" />
          </g>
        </svg>
      </button>

      <div className="gift__sparkles" aria-hidden="true">
        {sparkles.map((style, i) => (
          <span key={i} className="sparkle" style={style} />
        ))}
      </div>

      <p className="gift__hint" aria-hidden="true">
        tocca per aprire
      </p>
    </div>
  )
}
