/**
 * Deterministic abstract artwork used wherever the design calls for imagery.
 * Built from primitives rather than stock photography, so the site ships with
 * no invented client work and nothing to license.
 */
export type TileVariant = 'orbit' | 'grid' | 'stack' | 'signal' | 'mesh' | 'aperture' | 'field'

const strokeSoft = 'rgba(255,255,255,0.22)'
const strokeMid = 'rgba(255,255,255,0.4)'

function Orbit() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="78" fill="none" stroke={strokeSoft} />
      <circle cx="100" cy="100" r="56" fill="none" stroke={strokeSoft} />
      <circle cx="100" cy="100" r="34" fill="none" stroke={strokeSoft} />
      <line x1="52" y1="66" x2="148" y2="134" stroke={strokeMid} />
      <line x1="148" y1="66" x2="52" y2="134" stroke={strokeMid} />
      <circle cx="52" cy="66" r="9" fill="#fff" fillOpacity="0.85" />
      <circle cx="148" cy="66" r="9" fill="#fff" fillOpacity="0.55" />
      <circle cx="100" cy="148" r="9" fill="#fff" fillOpacity="0.35" />
      <circle cx="100" cy="100" r="14" fill="#03b3b1" />
    </svg>
  )
}

function Grid() {
  const dots = []
  for (let r = 0; r < 6; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      const d = Math.abs(r - 2.5) + Math.abs(c - 2.5)
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={30 + c * 28}
          cy={30 + r * 28}
          r={11 - d * 1.4}
          fill="#fff"
          fillOpacity={0.9 - d * 0.11}
        />
      )
    }
  }
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {dots}
    </svg>
  )
}

function Stack() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={40}
          y={40 + i * 24}
          width={120}
          height={16}
          rx={3}
          fill="#fff"
          fillOpacity={0.75 - i * 0.13}
        />
      ))}
      <rect x={40} y={40} width={120} height={112} rx={4} fill="none" stroke={strokeSoft} />
    </svg>
  )
}

function Signal() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <path d="M10 140 C50 140 50 70 90 70 C130 70 130 120 190 120" fill="none" stroke={strokeMid} strokeWidth="1.5" />
      <path d="M10 160 C60 160 60 100 110 100 C160 100 160 140 190 140" fill="none" stroke={strokeSoft} strokeWidth="1.5" />
      <circle cx="90" cy="70" r="7" fill="#03b3b1" />
      <circle cx="110" cy="100" r="5" fill="#fff" fillOpacity="0.7" />
    </svg>
  )
}

function Mesh() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`h${i}`} x1="20" y1={26 + i * 21} x2="180" y2={26 + i * 21} stroke={strokeSoft} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`v${i}`} x1={26 + i * 21} y1="20" x2={26 + i * 21} y2="180" stroke={strokeSoft} />
      ))}
      <rect x="68" y="68" width="64" height="64" fill="#03b3b1" fillOpacity="0.9" />
    </svg>
  )
}

function Aperture() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x="100"
          y="100"
          width="90"
          height="90"
          fill="none"
          stroke={strokeSoft}
          transform={`rotate(${i * 15} 100 100) translate(-45 -45)`}
        />
      ))}
      <circle cx="100" cy="100" r="18" fill="#fff" fillOpacity="0.9" />
    </svg>
  )
}

/** Wide banner artwork — the square shapes read badly at 16:7. */
function Field() {
  return (
    <svg viewBox="0 0 400 175" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 26 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={i * 16}
          y1="0"
          x2={i * 16 - 60}
          y2="175"
          stroke={strokeSoft}
          strokeWidth="0.5"
        />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 22} x2="400" y2={i * 22} stroke={strokeSoft} strokeWidth="0.5" />
      ))}
      <circle cx="120" cy="88" r="26" fill="none" stroke={strokeMid} />
      <circle cx="200" cy="88" r="26" fill="none" stroke={strokeMid} />
      <circle cx="280" cy="88" r="26" fill="none" stroke={strokeMid} />
      <circle cx="200" cy="88" r="7" fill="#03b3b1" />
    </svg>
  )
}

const shapes: Record<TileVariant, () => React.JSX.Element> = {
  orbit: Orbit,
  grid: Grid,
  stack: Stack,
  signal: Signal,
  mesh: Mesh,
  aperture: Aperture,
  field: Field
}

export default function AbstractTile({
  variant = 'orbit',
  className = '',
  tone = 'night'
}: {
  variant?: TileVariant
  className?: string
  tone?: 'night' | 'paper'
}) {
  const Shape = shapes[variant]
  const surface =
    tone === 'paper'
      ? 'bg-[#101010]'
      : 'bg-[radial-gradient(120%_120%_at_20%_0%,#2a2a2a_0%,#0d0d0d_60%)]'

  return (
    <div className={`relative overflow-hidden ${surface} ${className}`} aria-hidden="true">
      {/* Banner artwork bleeds to the edges; the square shapes get a margin. */}
      <div className={variant === 'field' ? 'absolute inset-0' : 'absolute inset-[12%]'}>
        <Shape />
      </div>
    </div>
  )
}
