import type { Board } from '../../types'
import { StatusLabel } from '../StatusLabel'
import { useApp } from '../../context/AppContext'

export function TimelineView({ board }: { board: Board }) {
  const { setSelectedItem } = useApp()
  return (
    <div className="timeline">
      {board.items.map((item, idx) => {
        const status = board.statuses.find((s) => s.id === item.values.status)
        const width = 35 + ((idx * 17) % 55)
        return (
          <button
            key={item.id}
            className="timeline-row"
            style={{ textAlign: 'left', width: '100%' }}
            onClick={() => setSelectedItem({ boardId: board.id, itemId: item.id })}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <strong>{item.name}</strong>
              <StatusLabel status={String(item.values.status ?? '')} statuses={board.statuses} />
            </div>
            <div className="timeline-bar">
              <div
                className="timeline-fill"
                style={{ width: `${width}%`, background: status?.color ?? '#6161ff' }}
              />
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
              {item.values.due ? `Starts ${item.values.due}` : 'Unscheduled'} ·{' '}
              {item.values.room ? `Room ${item.values.room}` : 'Resource TBD'}
            </div>
          </button>
        )
      })}
    </div>
  )
}

export function CalendarView({ board }: { board: Board }) {
  const { setSelectedItem } = useApp()
  return (
    <div className="calendar-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>
      {board.items.map((item) => (
        <button
          key={item.id}
          className="calendar-card"
          style={{ textAlign: 'left' }}
          onClick={() => setSelectedItem({ boardId: board.id, itemId: item.id })}
        >
          <div style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 6 }}>
            {item.values.due ? String(item.values.due) : 'No date'}
          </div>
          <strong>{item.name}</strong>
          <div style={{ marginTop: 10 }}>
            <StatusLabel status={String(item.values.status ?? '')} statuses={board.statuses} />
          </div>
        </button>
      ))}
    </div>
  )
}

export function ChartView({ board }: { board: Board }) {
  const counts = board.statuses.map((s) => ({
    ...s,
    count: board.items.filter((i) => i.values.status === s.id).length,
  }))
  const max = Math.max(1, ...counts.map((c) => c.count))
  return (
    <div className="chart-grid">
      {counts.map((c) => (
        <div key={c.id} className="chart-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{c.label}</strong>
            <span className="mono">{c.count}</span>
          </div>
          <div className="timeline-bar">
            <div
              className="timeline-fill"
              style={{ width: `${(c.count / max) * 100}%`, background: c.color }}
            />
          </div>
        </div>
      ))}
      {board.items.map((item) => (
        <div key={item.id} className="chart-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <span>{item.name}</span>
            <span className="mono">
              {item.values.util != null
                ? `${item.values.util}%`
                : item.values.value != null
                  ? String(item.values.value)
                  : item.values.amount != null
                    ? Number(item.values.amount).toLocaleString()
                    : '—'}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function DashboardView({ board }: { board: Board }) {
  return (
    <div className="widget-grid">
      {board.items.map((item) => (
        <div key={item.id} className="widget">
          <div className="label">{item.name}</div>
          <div className="value mono">
            {item.values.value != null ? String(item.values.value) : String(item.values.metric ?? '—')}
          </div>
          <div className="hint">{String(item.values.metric ?? board.name)}</div>
        </div>
      ))}
    </div>
  )
}
