function FlippingCalendar({ color, yearsElapsed, size = 48 }) {
  const totalMonths = Math.floor(yearsElapsed * 12)
  const monthLabel = ((totalMonths % 12) + 12) % 12
  const yearLabel = Math.floor(yearsElapsed)

  const monthNames = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
  ]

  const h = size * (56 / 48)

  return (
    <svg width={size} height={h} viewBox="0 0 48 56" aria-hidden="true">
      {/* hangers */}
      <line x1="14" y1="2" x2="14" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="34" y1="2" x2="34" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* body */}
      <rect x="4" y="8" width="40" height="44" rx="4" fill="none" stroke={color} strokeWidth="2" />
      {/* header band */}
      <rect x="4" y="8" width="40" height="14" rx="4" fill={color} opacity="0.85" />
      <text
        x="24"
        y="18"
        textAnchor="middle"
        fontSize="8"
        fontFamily="monospace"
        fontWeight="bold"
        fill="#06070F"
      >
        {monthNames[monthLabel]}
      </text>
      {/* page number, this is what visibly changes */}
      <text
        x="24"
        y="42"
        textAnchor="middle"
        fontSize="16"
        fontFamily="monospace"
        fontWeight="bold"
        fill={color}
      >
        {yearLabel + 1}
      </text>
    </svg>
  )
}

export default FlippingCalendar