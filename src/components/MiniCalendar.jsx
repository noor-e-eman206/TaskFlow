const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function MiniCalendar() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const monthName = now.toLocaleString('en-US', { month: 'long' })
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  return (
    <div className="card calendar">
      <div className="cal-head">
        <h3>{monthName}</h3>
        <span>{year}</span>
      </div>
      <div className="cal-grid">
        {DAYS.map((d, i) => (
          <span key={i} className="cal-dow">{d}</span>
        ))}
        {cells.map((d, i) => (
          <span key={i} className={d === now.getDate() ? 'cal-day today' : 'cal-day'}>
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}