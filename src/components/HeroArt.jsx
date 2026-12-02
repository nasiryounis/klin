import { palette as P } from '../data/palette.js'

// A browser window that sketches itself, gets "clicked", and reports Published.
// All motion is CSS (see Hero.css); with reduced motion it shows the finished state.
const delay = (ms) => ({ '--d': `${ms}ms` })

const cards = [
  { x: 96, tone: P.sun },
  { x: 226, tone: P.mint },
  { x: 356, tone: P.cobalt },
]

export default function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 560 520"
      role="img"
      aria-label="A website layout taking shape in a browser window, then being published"
    >
      {/* Backdrop */}
      <rect x="28" y="36" width="504" height="452" rx="36" fill={P.cobalt} stroke={P.ink} strokeWidth="2.5" />
      <circle cx="496" cy="72" r="24" fill={P.sun} stroke={P.ink} strokeWidth="2.5" />
      <rect x="52" y="446" width="76" height="26" rx="13" fill={P.coral} stroke={P.ink} strokeWidth="2.5" />

      {/* Window and its hard shadow */}
      <rect x="84" y="94" width="420" height="360" rx="20" fill={P.ink} />
      <rect x="72" y="82" width="420" height="360" rx="20" fill={P.white} stroke={P.ink} strokeWidth="2.5" />

      {/* Browser bar */}
      <line x1="72" y1="124" x2="492" y2="124" stroke={P.ink} strokeWidth="2.5" />
      <circle cx="98" cy="103" r="5" fill={P.coral} stroke={P.ink} strokeWidth="1.5" />
      <circle cx="116" cy="103" r="5" fill={P.sun} stroke={P.ink} strokeWidth="1.5" />
      <circle cx="134" cy="103" r="5" fill={P.mint} stroke={P.ink} strokeWidth="1.5" />
      <rect x="160" y="92" width="200" height="22" rx="11" fill={P.mist} stroke={P.ink} strokeWidth="1.5" />

      {/* Hero image block */}
      <rect className="build" style={delay(150)} x="96" y="148" width="170" height="140" rx="12" fill={P.coral} stroke={P.ink} strokeWidth="2" />
      <circle className="build" style={delay(450)} cx="150" cy="194" r="20" fill={P.sun} stroke={P.ink} strokeWidth="2" />
      <path
        className="build"
        style={delay(600)}
        d="M108 284 L148 240 L188 270 L222 246 L254 284 Z"
        fill={P.mint}
        stroke={P.ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Headline and paragraph lines */}
      <rect className="bar" style={delay(300)} x="290" y="152" width="170" height="14" rx="7" fill={P.ink} />
      <rect className="bar" style={delay(420)} x="290" y="174" width="150" height="14" rx="7" fill={P.ink} />
      <rect className="bar" style={delay(540)} x="290" y="196" width="96" height="14" rx="7" fill={P.ink} />
      <rect className="bar" style={delay(660)} x="290" y="226" width="160" height="8" rx="4" fill={P.soft} />
      <rect className="bar" style={delay(740)} x="290" y="242" width="138" height="8" rx="4" fill={P.soft} />

      {/* Button */}
      <g className="art-button">
        <rect className="build" style={delay(820)} x="290" y="266" width="100" height="30" rx="15" fill={P.cobalt} stroke={P.ink} strokeWidth="2" />
        <rect className="bar" style={delay(1000)} x="308" y="278" width="64" height="6" rx="3" fill={P.white} />
      </g>

      {/* Feature cards */}
      {cards.map(({ x, tone }, i) => (
        <g key={x}>
          <rect className="build" style={delay(900 + i * 140)} x={x} y="318" width="112" height="100" rx="12" fill={P.mist} stroke={P.ink} strokeWidth="2" />
          <circle className="build" style={delay(1100 + i * 140)} cx={x + 26} cy="344" r="12" fill={tone} stroke={P.ink} strokeWidth="2" />
          <rect className="bar" style={delay(1250 + i * 140)} x={x + 14} y="370" width="76" height="8" rx="4" fill={P.ink} />
          <rect className="bar" style={delay(1330 + i * 140)} x={x + 14} y="386" width="54" height="8" rx="4" fill={P.soft} />
        </g>
      ))}

      {/* Cursor arrives and clicks the button */}
      <polygon
        className="cursor"
        points="368,282 368,304 374,299 378,308 382,306 378,298 386,298"
        fill={P.ink}
        stroke={P.white}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* "Published" toast */}
      <g className="toast">
        <rect x="346" y="424" width="164" height="44" rx="22" fill={P.ink} />
        <rect x="340" y="418" width="164" height="44" rx="22" fill={P.white} stroke={P.ink} strokeWidth="2.5" />
        <circle cx="366" cy="440" r="7" fill={P.mint} stroke={P.ink} strokeWidth="2" />
        <text x="384" y="446" fontFamily="'Instrument Sans', system-ui, sans-serif" fontSize="17" fontWeight="600" fill={P.ink}>
          Published
        </text>
      </g>
    </svg>
  )
}
