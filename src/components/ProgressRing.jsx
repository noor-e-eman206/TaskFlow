export default function ProgressRing({ percent, color, size = 110, stroke = 10 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (percent / 100) * c
  const mid = size / 2

  return (
    <svg width={size} height={size}>
      <circle cx={mid} cy={mid} r={r} fill="none" stroke="rgba(255,252,248,0.25)" strokeWidth={stroke} />
      <circle
        cx={mid}
        cy={mid}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${mid} ${mid})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className="ring-text">
        {percent}%
      </text>
    </svg>
  )
}