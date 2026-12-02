import { palette as P } from '../data/palette.js'

// A designer's desk: a wireframe sheet, a palette-and-type sheet, a sticky note, a pencil.
// The sheets fan out slightly on hover (see About.css).
export default function AboutArt() {
  return (
    <svg
      className="about-art"
      viewBox="0 0 520 460"
      role="img"
      aria-label="Illustration of a design desk with a wireframe sheet, a color and type sheet, a sticky note, and a pencil"
    >
      <rect x="30" y="40" width="460" height="380" rx="36" fill={P.sun} stroke={P.ink} strokeWidth="2.5" />

      {/* Wireframe sheet */}
      <g className="sheet sheet-a">
        <rect x="88" y="82" width="196" height="260" rx="12" fill={P.ink} transform="translate(8 8)" />
        <rect x="88" y="82" width="196" height="260" rx="12" fill={P.white} stroke={P.ink} strokeWidth="2.5" />
        <rect x="108" y="104" width="104" height="11" rx="5.5" fill={P.ink} />
        <rect x="108" y="130" width="156" height="76" rx="8" fill={P.cobalt} stroke={P.ink} strokeWidth="2" />
        <circle cx="146" cy="160" r="14" fill={P.sun} stroke={P.ink} strokeWidth="2" />
        <rect x="108" y="222" width="132" height="8" rx="4" fill={P.soft} />
        <rect x="108" y="238" width="104" height="8" rx="4" fill={P.soft} />
        <rect x="108" y="268" width="68" height="24" rx="12" fill={P.coral} stroke={P.ink} strokeWidth="2" />
      </g>

      {/* Color and type sheet */}
      <g className="sheet sheet-b">
        <rect x="248" y="112" width="196" height="240" rx="12" fill={P.ink} transform="translate(8 8)" />
        <rect x="248" y="112" width="196" height="240" rx="12" fill={P.mist} stroke={P.ink} strokeWidth="2.5" />
        {[P.cobalt, P.sun, P.coral, P.mint].map((fill, i) => (
          <circle key={fill} cx={284 + i * 40} cy="152" r="16" fill={fill} stroke={P.ink} strokeWidth="2" />
        ))}
        <text
          x="268"
          y="268"
          fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
          fontSize="84"
          fontWeight="700"
          fill={P.ink}
        >
          Aa
        </text>
        <rect x="268" y="290" width="120" height="8" rx="4" fill={P.soft} />
        <rect x="268" y="306" width="88" height="8" rx="4" fill={P.soft} />
      </g>

      {/* Sticky note */}
      <g className="sticky">
        <rect x="56" y="318" width="92" height="92" rx="6" fill={P.mint} stroke={P.ink} strokeWidth="2.5" />
        <rect x="72" y="340" width="58" height="7" rx="3.5" fill={P.ink} opacity="0.55" />
        <rect x="72" y="358" width="44" height="7" rx="3.5" fill={P.ink} opacity="0.55" />
        <rect x="72" y="376" width="52" height="7" rx="3.5" fill={P.ink} opacity="0.55" />
      </g>

      {/* Pencil */}
      <g className="pencil" transform="translate(292 392) rotate(-22)">
        <rect x="0" y="0" width="128" height="18" rx="3" fill={P.coral} stroke={P.ink} strokeWidth="2.5" />
        <rect x="0" y="0" width="22" height="18" rx="3" fill={P.white} stroke={P.ink} strokeWidth="2.5" />
        <polygon points="128,0 128,18 158,9" fill="#F5DDB5" stroke={P.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="146,3.5 146,14.5 158,9" fill={P.ink} />
      </g>
    </svg>
  )
}
