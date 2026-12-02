import { palette as P } from '../data/palette.js'

// Three small browser-window illustrations used as portfolio thumbnails.
// The window runs past the bottom edge so each one looks like a cropped screenshot,
// but everything here is drawn in SVG.

const BACKGROUND = { clinic: P.cobalt, restaurant: P.coral, store: P.mint }
const stroke = { stroke: P.ink, strokeWidth: 2.5 }
const thin = { stroke: P.ink, strokeWidth: 1.5 }

function Window({ children }) {
  return (
    <>
      <rect x="44" y="40" width="392" height="320" rx="16" fill={P.white} {...stroke} />
      <line x1="44" y1="70" x2="436" y2="70" {...stroke} />
      <circle cx="66" cy="55" r="4.5" fill={P.coral} {...thin} />
      <circle cx="82" cy="55" r="4.5" fill={P.sun} {...thin} />
      <circle cx="98" cy="55" r="4.5" fill={P.mint} {...thin} />
      {children}
    </>
  )
}

function Clinic() {
  return (
    <Window>
      <rect x="70" y="96" width="170" height="16" rx="8" fill={P.ink} />
      <rect x="70" y="120" width="130" height="16" rx="8" fill={P.ink} />
      <rect x="70" y="152" width="150" height="8" rx="4" fill={P.soft} />
      <rect x="70" y="168" width="120" height="8" rx="4" fill={P.soft} />
      <rect x="70" y="196" width="96" height="30" rx="15" fill={P.cobalt} {...thin} />
      <rect x="86" y="208" width="64" height="6" rx="3" fill={P.white} />

      <rect x="268" y="92" width="144" height="200" rx="14" fill={P.mist} {...stroke} />
      {[112, 144, 176].map((y) => (
        <rect key={y} x="284" y={y} width="112" height="22" rx="6" fill={P.white} {...thin} />
      ))}
      <rect x="284" y="214" width="112" height="30" rx="15" fill={P.sun} {...thin} />
    </Window>
  )
}

function Restaurant() {
  return (
    <Window>
      <rect x="70" y="92" width="340" height="76" rx="14" fill={P.sun} {...stroke} />
      <circle cx="118" cy="130" r="26" fill={P.white} {...thin} />
      <circle cx="118" cy="130" r="12" fill={P.mint} {...thin} />
      <rect x="166" y="110" width="150" height="14" rx="7" fill={P.ink} />
      <rect x="166" y="134" width="110" height="8" rx="4" fill={P.ink} opacity="0.35" />

      {[188, 222, 256].map((y) => (
        <g key={y}>
          <rect x="70" y={y} width="150" height="12" rx="6" fill={P.ink} />
          <rect x="70" y={y + 17} width="100" height="7" rx="3.5" fill={P.soft} />
          <rect x="350" y={y - 2} width="60" height="24" rx="12" fill={P.mist} {...thin} />
        </g>
      ))}
    </Window>
  )
}

function Store() {
  const tones = [P.coral, P.sun, P.cobalt]
  return (
    <Window>
      {tones.map((tone, i) => {
        const x = 70 + i * 114
        return (
          <g key={tone}>
            <rect x={x} y="92" width="100" height="96" rx="12" fill={tone} {...stroke} />
            <circle cx={x + 50} cy="140" r="20" fill={P.white} {...thin} />
            <rect x={x} y="202" width="80" height="10" rx="5" fill={P.ink} />
            <rect x={x} y="220" width="48" height="8" rx="4" fill={P.soft} />
            <rect x={x} y="242" width="100" height="26" rx="13" fill={P.mist} {...thin} />
          </g>
        )
      })}
    </Window>
  )
}

const variants = { clinic: Clinic, restaurant: Restaurant, store: Store }

export default function ProjectArt({ variant, label }) {
  const Art = variants[variant]
  return (
    <svg
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
    >
      <rect width="480" height="320" fill={BACKGROUND[variant]} />
      <Art />
    </svg>
  )
}
