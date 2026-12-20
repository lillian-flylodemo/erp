import type { Board } from '../../types'
import { StatusLabel } from '../StatusLabel'
import { PersonCell } from '../PersonCell'
import { useApp } from '../../context/AppContext'

export function TableView({ board }: { board: Board }) {
  const {
    selectedIds,
    toggleSelected,
    selectMany,
    clearSelected,
    setSelectedItem,
    updateItemStatus,
    openTab,
    density,
  } = useApp()

  return (
    <div className={density === 'comfortable' ? 'density-comfortable' : ''}>
      {board.groups.map((group) => {
        const items = board.items.filter((i) => i.groupId === group.id)
        const allSelected = items.length > 0 && items.every((i) => selectedIds.has(i.id))
        return (
          <section key={group.id} className="group-block">
            <div className="group-header">
              <span className="board-dot" style={{ background: group.color, width: 12, height: 12 }} />
              <span>{group.name}</span>
              <span className="group-count">{items.length}</span>
            </div>
            <div className="table-wrap">
              <table className="board-table">
                <thead>
                  <tr>
                    <th style={{ width: 36 }}>
                      <input
                        type="checkbox"
                        aria-label={`Select all in ${group.name}`}
                        checked={allSelected}
                        onChange={() => {
                          if (allSelected) clearSelected()
                          else selectMany(items.map((i) => i.id))
                        }}
                      />
                    </th>
                    <th>Item</th>
                    {board.columns.map((col) => (
                      <th key={col.id} style={{ width: col.width }}>
                        {col.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr
                      key={item.id}
                      className={selectedIds.has(item.id) ? 'selected' : ''}
                      onClick={() => setSelectedItem({ boardId: board.id, itemId: item.id })}
                    >
                      <td onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedIds.has(item.id)}
                          aria-label={`Select ${item.name}`}
                          onChange={() => toggleSelected(item.id)}
                        />
                      </td>
                      <td>
                        <button
                          className="item-name-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedItem({ boardId: board.id, itemId: item.id })
                          }}
                        >
                          {item.name}
                        </button>
                        {item.studentId && (
                          <button
                            className="btn"
                            style={{ marginLeft: 8, padding: '2px 8px', fontSize: 11 }}
                            onClick={(e) => {
                              e.stopPropagation()
                              openTab({
                                kind: 'student',
                                title: item.name.split('—')[0].trim().split('(')[0].trim(),
                                studentId: item.studentId,
                              })
                            }}
                          >
                            Hub
                          </button>
                        )}
                      </td>
                      {board.columns.map((col) => {
                        const value = item.values[col.id]
                        if (col.type === 'status') {
                          return (
                            <td key={col.id} onClick={(e) => e.stopPropagation()}>
                              <StatusLabel
                                status={String(value ?? '')}
                                statuses={board.statuses}
                                onChange={(id) => updateItemStatus(board.id, item.id, id)}
                              />
                            </td>
                          )
                        }
                        if (col.type === 'person') {
                          return (
                            <td key={col.id}>
                              <PersonCell personId={String(value ?? '')} />
                            </td>
                          )
                        }
                        if (col.type === 'number') {
                          return (
                            <td key={col.id} className="mono">
                              {typeof value === 'number' ? value.toLocaleString() : String(value ?? '—')}
                            </td>
                          )
                        }
                        return <td key={col.id}>{value == null || value === '' ? '—' : String(value)}</td>
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
    </div>
  )
}
