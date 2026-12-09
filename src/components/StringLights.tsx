const COLORS = ['#ffd75e', '#ff5470', '#5fe39a', '#6cc8ff', '#fff4d6']
const SWAG_WIDTH = 250
const SAG = 34
const TOP = 10
const BULBS_PER_SWAG = 5

/** Point on the quadratic curve of one swag (t in [0,1]). */
function pointOnSwag(swag: number, t: number) {
  const x0 = swag * SWAG_WIDTH
  const x = x0 + t * SWAG_WIDTH
  // Quadratic Bezier with control point at the middle, 2*SAG below the ends.
  const y = TOP + 2 * (1 - t) * t * (2 * SAG)
  return { x, y }
}

function Lights({ swags, className }: { swags: number; className: string }) {
  const width = swags * SWAG_WIDTH
  const wire = Array.from({ length: swags }, (_, s) => {
    const x0 = s * SWAG_WIDTH
    return `${s === 0 ? `M${x0} ${TOP}` : ''} Q${x0 + SWAG_WIDTH / 2} ${TOP + 2 * SAG} ${x0 + SWAG_WIDTH} ${TOP}`
  }).join(' ')

  const bulbs = []
  for (let s = 0; s < swags; s++) {
    for (let b = 0; b < BULBS_PER_SWAG; b++) {
      const t = (b + 0.5) / BULBS_PER_SWAG
      bulbs.push({ ...pointOnSwag(s, t), color: COLORS[(s * BULBS_PER_SWAG + b) % COLORS.length] })
    }
  }

  return (
    <svg className={className} viewBox={`0 0 ${width} 70`} aria-hidden="true">
      <path d={wire} stroke="#1d3324" strokeWidth="2.5" fill="none" />
      {bulbs.map((bulb, i) => (
        <g key={i} transform={`translate(${bulb.x} ${bulb.y})`}>
          <rect x="-3.5" y="-2" width="7" height="7" rx="1.5" fill="#2b3d2f" />
          <ellipse
            className="bulb"
            cx="0"
            cy="13"
            rx="6"
            ry="9"
            fill={bulb.color}
            style={{ color: bulb.color, animationDelay: `${((i * 0.37) % 1.8).toFixed(2)}s` }}
          />
        </g>
      ))}
    </svg>
  )
}

/** Twinkling string of lights under the title; fewer swags on narrow screens. */
export function StringLights() {
  return (
    <div className="lights">
      <Lights swags={2} className="lights__svg lights__svg--narrow" />
      <Lights swags={4} className="lights__svg lights__svg--wide" />
    </div>
  )
}
