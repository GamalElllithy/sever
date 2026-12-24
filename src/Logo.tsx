export default function Logo({ className = 'h-7 w-auto', slash = '#E4007C', stroke = 'currentColor' }: { className?: string; slash?: string; stroke?: string }) {
  // Bespoke wordmark: hand-built angular letterforms on a 56-unit grid.
  // The É accent is extended into the brand slash that cuts the whole word.
  const s = { fill: 'none', stroke, strokeWidth: 9, strokeLinecap: 'square' as const, strokeLinejoin: 'miter' as const }
  return (
    <svg viewBox="0 0 340 84" className={className} role="img" aria-label="SÉVER">
      {/* S */}
      <path d="M52 16 H14 L14 40 H52 L52 68 H14" {...s} />
      {/* É */}
      <path d="M76 68 V16 H112 M76 42 H104 M76 68 H112" {...s} />
      {/* V */}
      <path d="M128 16 L148 68 L168 16" {...s} />
      {/* E */}
      <path d="M224 16 H188 V68 H224 M188 42 H216" {...s} />
      {/* R */}
      <path d="M244 68 V16 H276 L276 40 H244 M262 40 L284 68" {...s} />
      {/* extended accent slash through É */}
      <path d="M66 78 L122 4" fill="none" stroke={slash} strokeWidth="7" strokeLinecap="square" />
    </svg>
  )
}
