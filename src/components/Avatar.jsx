// Illustrated profile picture drawn in SVG, so there are no image files to host.
const INK = '#101636'

export default function Avatar({ skin, hair, shirt, bg, style = 'short', size = 56, label }) {
  return (
    <svg
      className="avatar"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={label}
    >
      <rect width="64" height="64" fill={bg} />

      {/* Hair behind the head */}
      {style === 'long' && (
        <path d="M17 31c-2-15 5-21 15-21s17 6 15 21c0 8 1 14 3 18H14c2-4 3-10 3-18z" fill={hair} />
      )}
      {style === 'bun' && <circle cx="32" cy="10" r="6.5" fill={hair} />}

      {/* Shoulders, neck, head */}
      <path d="M8 66c0-14 10-21 24-21s24 7 24 21z" fill={shirt} />
      <rect x="28" y="34" width="8" height="13" rx="3" fill={skin} />
      <ellipse cx="32" cy="28" rx="11" ry="13" fill={skin} />

      {/* Front hair */}
      {style === 'short' && (
        <path d="M20.5 27c-1-10 5-15 12-15 8 0 12.5 6 10.5 15-1.5-5-4.5-8-9-8-5 0-11 2-13.5 8z" fill={hair} />
      )}
      {style === 'long' && (
        <path d="M20.5 26c2-8 8-11 14-10 5.5 1 8.5 5 8.5 10-4-4-8-6-12.5-6-4 0-7.5 2-10 6z" fill={hair} />
      )}
      {style === 'bun' && (
        <path d="M20.5 27c-.5-9 5-14 12-14 7.5 0 12 5 11.5 14-2-5-5-8-10-8-5.5 0-11 2-13.5 8z" fill={hair} />
      )}

      {/* Face */}
      <circle cx="28" cy="29.5" r="1.2" fill={INK} />
      <circle cx="36" cy="29.5" r="1.2" fill={INK} />
      <path d="M29 34.5c2 2 4 2 6 0" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
