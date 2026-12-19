import { archPath, starPoints, PatternBg, Lantern, Rosette, Leaf } from './Ornaments.jsx'

const GOLD = '#C4A265'

/* Illustrated architectural scenes used in the gallery. No people, no fake photos. */
function ArchScene() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="as-glow" cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor="#F6DFA6" stopOpacity=".95" />
          <stop offset="60%" stopColor="#B8975A" stopOpacity=".35" />
          <stop offset="100%" stopColor="#0A2A23" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="as-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#164D40" /><stop offset="1" stopColor="#0A2A23" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="#0F3D33" />
      <path d={archPath(60, 50, 280, 450, true)} fill="url(#as-glow)" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={archPath(60 + i * 18, 50 + i * 16, 280 - i * 36, 450 - i * 16)} fill="none" stroke={GOLD} strokeWidth={i === 0 ? 3 : 1.2} opacity={1 - i * 0.18} />
      ))}
      <path d={archPath(150, 200, 100, 300, true)} fill="#0A2A23" opacity=".75" />
      <rect y="440" width="400" height="60" fill="url(#as-floor)" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${200 + (i - 3) * 14} 440 L${200 + (i - 3) * 70} 500`} stroke={GOLD} strokeWidth=".6" opacity=".4" />
      ))}
    </svg>
  )
}

function GeometryScene() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill="#0A2A23" />
      <g fill="none" stroke={GOLD}>
        {[190, 150, 110, 70].map((r, i) => (
          <polygon key={r} points={starPoints(200, 250, 16, r, r * 0.72)} strokeWidth={i === 0 ? 1.6 : 1} opacity={0.95 - i * 0.12} />
        ))}
        <polygon points={starPoints(200, 250, 8, 52, 30)} strokeWidth="1.4" fill="#C4A265" fillOpacity=".15" />
        <circle cx="200" cy="250" r="14" fill={GOLD} fillOpacity=".4" />
        {[0, 90, 180, 270].map((a) => (
          <polygon key={a} points={starPoints(0, 0, 8, 34, 20)} transform={`translate(${200 + 165 * Math.cos((a * Math.PI) / 180 + Math.PI / 4)} ${250 + 165 * Math.sin((a * Math.PI) / 180 + Math.PI / 4)})`} strokeWidth="1" opacity=".8" />
        ))}
      </g>
    </svg>
  )
}

function LanternsScene() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 70%, #1C4A3E 0%, #0A2A23 70%)' }} aria-hidden="true">
      <PatternBg opacity={0.1} size={60} />
      <div className="sway absolute left-[6%] top-0"><Lantern scale={1.15} /></div>
      <div className="sway absolute left-[40%] top-[-18%]" style={{ animationDelay: '-2s' }}><Lantern scale={1.5} /></div>
      <div className="sway absolute right-[4%] top-[6%]" style={{ animationDelay: '-4s' }}><Lantern scale={1} /></div>
    </div>
  )
}

function DoorScene() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill="#D9C8A4" />
      <rect x="0" y="0" width="400" height="500" fill="#C7B38B" opacity=".3" />
      <path d={archPath(60, 40, 280, 460, true)} fill="#5B3A22" />
      <path d={archPath(60, 40, 280, 460)} fill="none" stroke={GOLD} strokeWidth="3" />
      <path d={archPath(46, 26, 308, 474)} fill="none" stroke="#8C7440" strokeWidth="6" opacity=".7" />
      <line x1="200" y1="150" x2="200" y2="500" stroke="#2C1A0C" strokeWidth="3" />
      {[0, 1].map((side) =>
        [0, 1, 2].map((row) => {
          const x = side === 0 ? 82 : 214
          const y = 215 + row * 90
          return (
            <g key={`${side}${row}`} fill="none" stroke={GOLD} strokeWidth="1.2">
              <rect x={x} y={y} width="104" height="72" rx="3" fill="#6B4527" />
              <polygon points={starPoints(x + 52, y + 36, 8, 26, 14)} />
              <circle cx={x + 52} cy={y + 36} r="4" fill={GOLD} />
            </g>
          )
        }),
      )}
      <path d={archPath(86, 100, 228, 150)} fill="none" stroke={GOLD} strokeWidth="1.2" opacity=".8" />
      <circle cx="200" cy="140" r="26" fill="none" stroke={GOLD} strokeWidth="1.4" />
      <polygon points={starPoints(200, 140, 12, 22, 13)} fill={GOLD} fillOpacity=".4" stroke={GOLD} strokeWidth="1" />
      {[[186, 340], [214, 340]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill="#9A7B3F" stroke={GOLD} />
      ))}
    </svg>
  )
}

function FloralScene() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill="#F0E4CB" />
      <path d={archPath(50, 40, 300, 460)} fill="none" stroke={GOLD} strokeWidth="1.4" />
      {[[110, 330, -40], [150, 380, -10], [260, 380, 190], [290, 330, 220], [200, 300, -90], [120, 270, -60], [280, 270, 240]].map(([x, y, r], i) => (
        <Leaf key={i} x={x} y={y} rot={r} len={74} fill={i % 2 ? '#2E6B58' : '#3C7A66'} />
      ))}
      <Rosette cx={200} cy={265} r={62} fill="#C99A8E" inner="#EBD3C5" />
      <Rosette cx={120} cy={340} r={42} fill="#E3CBA0" stroke="#9A7B3F" inner="#F5EAD0" petals={9} />
      <Rosette cx={285} cy={345} r={44} fill="#B97F74" stroke="#7A4A42" inner="#E5C5B8" />
      <Rosette cx={168} cy={170} r={30} fill="#E3CBA0" stroke="#9A7B3F" inner="#F5EAD0" petals={7} />
      <Rosette cx={240} cy={160} r={26} fill="#C99A8E" inner="#EBD3C5" petals={7} />
      {[[90, 250], [310, 240], [200, 105], [75, 400], [325, 410]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#B8975A" opacity=".8" />
      ))}
    </svg>
  )
}

function CourtyardScene() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cy-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E6C6" /><stop offset="1" stopColor="#E3D2A6" />
        </linearGradient>
        <linearGradient id="cy-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8C79F" /><stop offset="1" stopColor="#A99468" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="#E7D8B2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const w = 300 - i * 52
        const x = 200 - w / 2
        const y = 30 + i * 46
        const h = 380 - i * 54
        return (
          <g key={i}>
            <path d={archPath(x, y, w, h, true)} fill={i === 4 ? 'url(#cy-sky)' : i % 2 ? '#CDBB92' : '#DCCBA2'} />
            <path d={archPath(x, y, w, h)} fill="none" stroke="#7A5C22" strokeWidth={2.4 - i * 0.3} opacity=".85" />
          </g>
        )
      })}
      <path d="M0 410 H400 V500 H0 Z" fill="url(#cy-floor)" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${200 + (i - 4) * 10} 340 L${200 + (i - 4) * 90} 500`} stroke="#7A5C22" strokeWidth=".7" opacity=".4" />
      ))}
      {[420, 450, 480].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#7A5C22" strokeWidth=".6" opacity=".35" />
      ))}
    </svg>
  )
}

const MAP = { arch: ArchScene, geometry: GeometryScene, lanterns: LanternsScene, door: DoorScene, floral: FloralScene, courtyard: CourtyardScene }

export default function Scene({ kind }) {
  const C = MAP[kind] || ArchScene
  return <C />
}
