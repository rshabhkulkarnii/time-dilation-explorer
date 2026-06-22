function AgingFigure({ color, yearsElapsed, size = 56 }) {
  let stage = 1
  if (yearsElapsed > 7) stage = 3
  else if (yearsElapsed > 3) stage = 2

  const hairColor = stage === 1 ? color : stage === 2 ? '#9C9AA8' : '#C9C7D1'
  const stoop = stage === 1 ? 0 : stage === 2 ? 4 : 8
  const h = size * (80 / 56)

  return (
    <svg width={size} height={h} viewBox="0 0 56 80" aria-hidden="true">
      <circle cx={28} cy={14 + stoop * 0.3} r="9" fill={hairColor} />
      <line
        x1={28}
        y1={23 + stoop * 0.3}
        x2={28 - stoop}
        y2={55}
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line x1={28 - stoop} y1={55} x2={16} y2={76} stroke={color} strokeWidth="4" strokeLinecap="round" />
      <line x1={28 - stoop} y1={55} x2={38} y2={76} stroke={color} strokeWidth="4" strokeLinecap="round" />
      <line x1={28 - stoop} y1={34} x2={14} y2={48} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      {stage === 3 ? (
        <>
          <line x1={28 - stoop} y1={34} x2={40} y2={50} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <line x1={42} y1={48} x2={42} y2={76} stroke="#F2EFFA" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </>
      ) : (
        <line x1={28 - stoop} y1={34} x2={42} y2={48} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      )}
    </svg>
  )
}

export default AgingFigure