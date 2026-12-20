import { ExternalLink, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { StatusLabel } from '../StatusLabel'
import { PersonCell } from '../PersonCell'

export function ItemPanel() {
  const { boards, selectedItem, setSelectedItem, updateItemStatus, openTab } = useApp()
  if (!selectedItem) return null
  const board = boards.find((b) => b.id === selectedItem.boardId)
  const item = board?.items.find((i) => i.id === selectedItem.itemId)
  if (!board || !item) return null

  return (
    <aside className="item-panel" aria-label="Item details">
      <div className="panel-header">
        <div>
          <div className="crumb">{board.name}</div>
          <h2>{item.name}</h2>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {item.studentId && (
            <button
              className="btn"
              title="Open Student Hub in new workspace tab"
              onClick={() =>
                openTab({
                  kind: 'student',
                  title: item.name.split('—')[0].trim().split('(')[0].trim(),
                  studentId: item.studentId,
                })
              }
            >
              <ExternalLink size={14} /> Hub
            </button>
          )}
          <button className="btn" aria-label="Close panel" onClick={() => setSelectedItem(null)}>
            <X size={16} />
          </button>
        </div>
      </div>
      <div className="panel-body">
        {item.blockedReason && <div className="policy-banner">{item.blockedReason}</div>}
        <div className="panel-section">
          <h3>Fields</h3>
          <div className="list-row">
            <span>Status</span>
            <StatusLabel
              status={String(item.values.status ?? '')}
              statuses={board.statuses}
              onChange={(id) => updateItemStatus(board.id, item.id, id)}
            />
          </div>
          {board.columns
            .filter((c) => c.id !== 'status')
            .map((col) => (
              <div className="list-row" key={col.id}>
                <span>{col.name}</span>
                <span>
                  {col.type === 'person' ? (
                    <PersonCell personId={String(item.values[col.id] ?? '')} />
                  ) : col.type === 'number' ? (
                    <span className="mono">
                      {item.values[col.id] == null
                        ? '—'
                        : Number(item.values[col.id]).toLocaleString()}
                    </span>
                  ) : (
                    String(item.values[col.id] ?? '—')
                  )}
                </span>
              </div>
            ))}
        </div>
        {item.subitems && item.subitems.length > 0 && (
          <div className="panel-section">
            <h3>Subitems</h3>
            {item.subitems.map((s) => (
              <div key={s.id} className="subitem">
                <strong>{s.name}</strong>
                <span style={{ color: 'var(--text-muted)' }}>{s.detail}</span>
              </div>
            ))}
          </div>
        )}
        <div className="panel-section">
          <h3>Updates</h3>
          {(item.updates ?? []).length === 0 && (
            <div style={{ color: 'var(--text-faint)', fontSize: 13 }}>No updates yet.</div>
          )}
          {(item.updates ?? []).map((u) => (
            <div key={u.id} className="update">
              <div className="meta">
                {u.author} · {u.at}
                {u.system ? ' · system' : ''}
              </div>
              <div>{u.body}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
