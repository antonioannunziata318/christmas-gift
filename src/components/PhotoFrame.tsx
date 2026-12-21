import gift from '../assets/gift.jpg'
import { PineSprig } from './PineSprig'

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

/** Gilded frame with the gift photo and pine sprigs on each corner. */
export function PhotoFrame() {
  return (
    <figure className="frame">
      {/* shared gold gradient referenced by the sprigs */}
      <svg width="0" height="0" className="sr-defs" aria-hidden="true">
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8a6a1f" />
            <stop offset="0.3" stopColor="#f6e27a" />
            <stop offset="0.55" stopColor="#c99a2e" />
            <stop offset="0.8" stopColor="#fff2b0" />
            <stop offset="1" stopColor="#9c7424" />
          </linearGradient>
        </defs>
      </svg>
      <div className="frame__photo">
        <img src={gift} alt="Il regalo: la lavapavimenti Tineco Floor One S7 e una caraffa in acciaio, incartati con un fiocco rosso" />
      </div>
      {CORNERS.map((corner) => (
        <PineSprig key={corner} className={`sprig sprig--${corner}`} />
      ))}
    </figure>
  )
}
