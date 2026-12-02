import { brand } from '../data/content.js'

export default function Logo({ light = false }) {
  return (
    <a className={`logo${light ? ' logo--light' : ''}`} href="#home" aria-label={`${brand.name} Studio, back to top`}>
      <svg className="logo__mark" width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="#2A3EF0" stroke="#101636" strokeWidth="2" />
        <path
          d="M9.5 24V15.5a6.5 6.5 0 0 1 13 0V24z"
          fill="#FFC83D"
          stroke="#101636"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M13.5 24v-5a2.5 2.5 0 0 1 5 0v5z" fill="#101636" />
      </svg>
      <span className="logo__word">{brand.name}</span>
    </a>
  )
}
