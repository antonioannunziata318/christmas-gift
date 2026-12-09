import { useMemo, type CSSProperties } from 'react'
import { createRandom } from '../lib/random'

/** Flakes rendered; CSS shows at most 45 (35 on small screens). */
const FLAKE_COUNT = 45

export function Snow() {
  const flakes = useMemo(() => {
    const random = createRandom(1225)
    return Array.from({ length: FLAKE_COUNT }, () => {
      const size = 2 + random() * 5
      const duration = 9 + random() * 10
      return {
        left: `${(random() * 100).toFixed(2)}%`,
        width: `${size.toFixed(1)}px`,
        height: `${size.toFixed(1)}px`,
        opacity: 0.45 + random() * 0.5,
        animationDuration: `${duration.toFixed(1)}s`,
        animationDelay: `${(-random() * duration).toFixed(1)}s`,
        '--drift': `${((random() - 0.5) * 80).toFixed(0)}px`,
      } as CSSProperties
    })
  }, [])

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((style, i) => (
        <span key={i} className="snow__flake" style={style} />
      ))}
    </div>
  )
}
