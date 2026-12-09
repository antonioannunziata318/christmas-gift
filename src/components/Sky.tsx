import { useMemo } from 'react'
import { createRandom } from '../lib/random'

const LAYERS = 3
const STARS_PER_LAYER = 40

/** Night sky gradient with three layers of twinkling stars (box-shadow dots). */
export function Sky() {
  const layers = useMemo(() => {
    const random = createRandom(2412)
    return Array.from({ length: LAYERS }, () =>
      Array.from({ length: STARS_PER_LAYER }, () => {
        const x = (random() * 100).toFixed(2)
        // Keep stars mostly in the upper part of the sky.
        const y = (Math.pow(random(), 1.6) * 80).toFixed(2)
        const alpha = (0.5 + random() * 0.5).toFixed(2)
        return `${x}vw ${y}vh 0 0 rgba(255, 250, 235, ${alpha})`
      }).join(', '),
    )
  }, [])

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__glow" />
      {layers.map((shadow, i) => (
        <div key={i} className={`sky__stars sky__stars--${i}`} style={{ boxShadow: shadow }} />
      ))}
    </div>
  )
}
