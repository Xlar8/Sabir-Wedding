import { useId } from 'react'

/* Equilateral pointed (Mughal-style) arch path. x,y = top-left of bounding box. */
export const archPath = (x, y, w, h, close = false) => {
  const s = w * 0.866
  return `M${x} ${y + h} V${y + s} A${w} ${w} 0 0 1 ${x + w / 2} ${y} A${w} ${w} 0 0 1 ${x + w} ${y + s} V${y + h}${close ? ' Z' : ''}`
}

/* n-pointed star polygon points */
export const starPoints = (cx, cy, n, r1, r2, rot = -Math.PI / 2) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? r1 : r2
    const a = rot + (i * Math.PI) / n
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
  }).join(' ')

/* Subtle repeating eight-pointed-star lattice, fills its parent */
export function PatternBg({ color = '#C4A265', opacity = 0.12, size = 72, className = '' }) {
  const id = useId().replace(/:/g, '')
  const c = size / 2
  const s = size * 0.52
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" style={{ opacity }}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1">
            <rect x={c - s / 2} y={c - s / 2} width={s} height={s} />
            <rect x={c - s / 2} y={c - s / 2} width={s} height={s} transform={`rotate(45 ${c} ${c})`} />
            <circle cx={c} cy={c} r={s * 0.22} />
            <path d={`M0 0 L${c - s / 2} ${c - s / 2} M${size} 0 L${c + s / 2} ${c - s / 2} M0 ${size} L${c - s / 2} ${c + s / 2} M${size} ${size} L${c + s / 2} ${c + s / 2}`} opacity=".6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

export function Divider({ color = '#C4A265', className = '' }) {
  return (
    <svg viewBox="0 0 240 24" className={`mx-auto h-5 w-48 ${className}`} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1">
        <path d="M0 12 H92" />
        <path d="M148 12 H240" />
        <path d="M120 3 L129 12 L120 21 L111 12 Z" />
        <path d="M100 12 L106 8 M100 12 L106 16 M140 12 L134 8 M140 12 L134 16" />
      </g>
      <circle cx="120" cy="12" r="1.8" fill={color} />
    </svg>
  )
}

/* Rotated corner flourish for cards */
export function Corner({ className = '', color = '#C4A265' }) {
  return (
    <svg viewBox="0 0 60 60" className={`h-12 w-12 ${className}`} aria-hidden="true" fill="none" stroke={color} strokeWidth="1.2">
      <path d="M2 58 V14 Q2 2 14 2 H58" />
      <path d="M10 58 V18 Q10 10 18 10 H58" opacity=".55" />
      <path d="M18 26 Q18 18 26 18 Q32 18 32 24 Q32 30 26 28" />
      <circle cx="26" cy="24" r="1.4" fill={color} stroke="none" />
    </svg>
  )
}

export function Lantern({ className = '', glow = '#F2C879', scale = 1 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 80 190" className={className} style={{ width: 80 * scale }} aria-hidden="true">
      <defs>
        <radialGradient id={`g${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glow} stopOpacity=".95" />
          <stop offset="55%" stopColor={glow} stopOpacity=".25" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <line x1="40" y1="0" x2="40" y2="34" stroke="#C4A265" strokeWidth="1.2" />
      <circle cx="40" cy="38" r="5" fill="none" stroke="#C4A265" strokeWidth="1.5" />
      <g className="flicker">
        <circle cx="40" cy="112" r="62" fill={`url(#g${id})`} />
      </g>
      <path d="M26 52 H54 L50 62 H30 Z" fill="#9A7B3F" stroke="#C4A265" strokeWidth="1" />
      <path d="M30 62 H50 Q64 96 50 150 H30 Q16 96 30 62 Z" fill={glow} fillOpacity=".38" stroke="#C4A265" strokeWidth="1.4" />
      <path d="M40 62 V150 M30 62 Q22 106 30 150 M50 62 Q58 106 50 150" stroke="#C4A265" strokeWidth=".9" fill="none" opacity=".8" />
      <ellipse cx="40" cy="108" rx="5" ry="12" fill="#FFF2CF" opacity=".95" className="flicker" />
      <path d="M28 150 H52 L48 160 H32 Z" fill="#9A7B3F" stroke="#C4A265" strokeWidth="1" />
      <path d="M40 160 V176 M36 176 H44 L40 186 Z" stroke="#C4A265" strokeWidth="1.2" fill="#C4A265" />
    </svg>
  )
}

/* Simple rosette flower made of petals */
export function Rosette({ cx, cy, r = 30, petals = 8, fill = '#C99A8E', stroke = '#8C5B50', inner = '#E9CFC1' }) {
  return (
    <g>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy - r * 0.52}
          rx={r * 0.3}
          ry={r * 0.52}
          fill={fill}
          stroke={stroke}
          strokeWidth="0.8"
          opacity=".92"
          transform={`rotate(${(360 / petals) * i} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.36} fill={inner} stroke={stroke} strokeWidth="0.8" />
      <circle cx={cx} cy={cy} r={r * 0.12} fill="#B8975A" />
    </g>
  )
}

export function Leaf({ x, y, rot = 0, len = 46, fill = '#2E6B58' }) {
  return (
    <path
      d={`M0 0 Q${len * 0.35} ${-len * 0.28} ${len} 0 Q${len * 0.35} ${len * 0.28} 0 0 Z`}
      fill={fill}
      stroke="#0F3D33"
      strokeWidth=".7"
      transform={`translate(${x} ${y}) rotate(${rot})`}
    />
  )
}
