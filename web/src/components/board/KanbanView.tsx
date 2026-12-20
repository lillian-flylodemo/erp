import type { Board } from '../../types'
import { PersonCell } from '../PersonCell'
import { useApp } from '../../context/AppContext'

export function KanbanView({ board }: { board: Board }) {
  const { setSelectedItem, updateItemStatus } = useApp()

  return (
    <div className="kanban" role="list">
      {board.statuses.map((status) => {
        const cards = board.items.filter((i) => i.values.status === status.id)
        return (
          <div key={status.id} className="kanban-col" role="list">
            <h4>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="board-dot" style={{ background: status.color }} />
                {status.label}
              </span>
              <span className="group-count">{cards.length}</span>
            </h4>
            {cards.map((item) => (
              <button
                key={item.id}
                className={`kanban-card ${item.blockedReason ? 'blocked' : ''}`}
                onClick={() => setSelectedItem({ boardId: board.id, itemId: item.id })}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const itemId = e.dataTransfer.getData('text/item-id')
                  if (itemId) updateItemStatus(board.id, itemId, status.id)
                }}
                draggable={!item.blockedReason}
                onDragStart={(e) => {
                  if (item.blockedReason) {
                    e.preventDefault()
                    return
                  }
                  e.dataTransfer.setData('text/item-id', item.id)
                }}
              >
                <div className="card-title">{item.name}</div>
                <div className="card-meta">
                  <PersonCell personId={String(item.values.owner ?? '')} />
                  <span>{item.values.due ? String(item.values.due) : ''}</span>
                </div>
                {item.blockedReason && (
                  <div style={{ marginTop: 8, color: 'var(--danger)', fontSize: 11, fontWeight: 600 }}>
                    Policy blocked
                  </div>
                )}
              </button>
            ))}
            <div
              style={{ minHeight: 24 }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const itemId = e.dataTransfer.getData('text/item-id')
                if (itemId) updateItemStatus(board.id, itemId, status.id)
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
