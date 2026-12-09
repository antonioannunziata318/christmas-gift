import { useMemo } from 'react'

type Point = [number, number]

/** Needle strokes along a branch, alternating sides, shorter towards the tip. */
function needles(from: Point, to: Point, count: number, length: number): string {
  const [x0, y0] = from
  const [x1, y1] = to
  const angle = Math.atan2(y1 - y0, x1 - x0)
  let d = ''
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1)
    const x = x0 + (x1 - x0) * t
    const y = y0 + (y1 - y0) * t
    const len = length * (1 - t * 0.55)
    for (const side of [-1, 1]) {
      const a = angle + side * 0.75 + 0.25 // sweep needles forward
      d += `M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)} `
    }
  }
  return d
}

const BRANCHES: { from: Point; to: Point; count: number; length: number; color: string }[] = [
  { from: [10, 12], to: [118, 26], count: 14, length: 16, color: '#1d5a35' },
  { from: [12, 10], to: [26, 118], count: 14, length: 16, color: '#1d5a35' },
  { from: [10, 10], to: [74, 62], count: 9, length: 14, color: '#2f7d4b' },
  { from: [14, 14], to: [88, 44], count: 9, length: 12, color: '#3f9a5c' },
  { from: [14, 14], to: [44, 88], count: 9, length: 12, color: '#3f9a5c' },
]

const BERRIES: Point[] = [
  [24, 24],
  [34, 18],
  [18, 34],
  [36, 32],
]

/** Pine branch with red berries, drawn for the top-left corner; CSS mirrors it for the others. */
export function PineSprig({ className }: { className: string }) {
  const paths = useMemo(
    () => BRANCHES.map((b) => ({ ...b, d: needles(b.from, b.to, b.count, b.length) })),
    [],
  )

  return (
    <svg className={className} viewBox="0 0 130 130" aria-hidden="true">
      {paths.map((b, i) => (
        <g key={i}>
          <path d={`M${b.from[0]} ${b.from[1]} L${b.to[0]} ${b.to[1]}`} stroke="#3b2a16" strokeWidth="2.2" strokeLinecap="round" />
          <path d={b.d} stroke={b.color} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {BERRIES.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6.5" fill="#b3122e" />
          <circle cx={x - 2} cy={y - 2} r="2" fill="#ff8a9a" opacity="0.8" />
        </g>
      ))}
      <circle cx="46" cy="46" r="7" fill="url(#gold)" opacity="0.95" />
    </svg>
  )
}
