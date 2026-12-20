export default function Flower({ size = 80, petal = '#E1B8A2', center = '#CF7D65', petals = 8, className = '' }) {
  const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i)
  return (
    <svg className={className} width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      {angles.map((a) => (
        <ellipse key={a} cx="0" cy="-24" rx="11" ry="22" fill={petal} opacity="0.92" transform={`rotate(${a})`} />
      ))}
      <circle r="10" fill={center} />
      <circle r="4" fill="#F2DEC7" opacity="0.75" />
    </svg>
  )
}

export function Leaf({ size = 80, color = '#ABA66F', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M10 90 C 10 40, 50 10, 90 10 C 90 60, 50 90, 10 90 Z" fill={color} />
      <path d="M10 90 L 80 20" stroke="#F2DEC7" strokeWidth="2" opacity="0.6" fill="none" />
    </svg>
  )
}