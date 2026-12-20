import type { StatusOption } from '../types'

export function StatusLabel({
  status,
  statuses,
  onChange,
}: {
  status: string
  statuses: StatusOption[]
  onChange?: (id: string) => void
}) {
  const opt = statuses.find((s) => s.id === status) ?? {
    id: status,
    label: status || '—',
    color: '#C4C4C4',
  }

  if (!onChange) {
    return (
      <span className="status-label" style={{ background: opt.color }} title={opt.label}>
        {opt.label}
      </span>
    )
  }

  return (
    <label className="status-label" style={{ background: opt.color, padding: 0 }}>
      <span className="visually-hidden">{opt.label}</span>
      <select
        aria-label="Status"
        value={opt.id}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: 'transparent',
          color: 'white',
          border: 0,
          fontWeight: 700,
          fontSize: 12,
          padding: '4px 8px',
          width: '100%',
        }}
      >
        {statuses.map((s) => (
          <option key={s.id} value={s.id} style={{ color: '#323338' }}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  )
}
