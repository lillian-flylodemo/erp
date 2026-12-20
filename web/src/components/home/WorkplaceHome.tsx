import { getWorkplace } from '../../data/workplaces'
import { getBoardsForWorkplace } from '../../data/boards'
import { useApp } from '../../context/AppContext'
import { inboxItems } from '../../data/inbox'

export function WorkplaceHome() {
  const { workplaceId, openTab } = useApp()
  const workplace = getWorkplace(workplaceId)
  const boards = getBoardsForWorkplace(workplaceId)
  const attention = inboxItems.filter((i) => i.workplaceId === workplaceId).slice(0, 4)

  return (
    <div>
      <div className="board-title-row" style={{ marginBottom: 16 }}>
        <div>
          <div className="crumb">Workplace home</div>
          <h1 className="board-title">{workplace.homeTitle}</h1>
          <p className="board-desc">{workplace.homeSubtitle}</p>
        </div>
        <span className="sample-tag">{workplace.name}</span>
      </div>

      <div className="widget-grid">
        {workplace.widgets.map((w) => (
          <div key={w.id} className={`widget ${w.tone}`}>
            <div className="label">{w.title}</div>
            <div className="value">{w.value}</div>
            <div className="hint">{w.hint}</div>
          </div>
        ))}
      </div>

      <h3 style={{ margin: '8px 0 10px', fontSize: 14 }}>Attention inbox</h3>
      <div className="inbox-list" style={{ marginBottom: 20 }}>
        {attention.length === 0 && (
          <div className="empty" style={{ padding: 20 }}>
            No attention items for this workplace.
          </div>
        )}
        {attention.map((item) => (
          <button
            key={item.id}
            className="inbox-item"
            onClick={() => {
              if (item.studentId) {
                openTab({ kind: 'student', title: 'Student', studentId: item.studentId })
              } else if (item.boardId) {
                openTab({ kind: 'board', title: item.title, boardId: item.boardId })
              }
            }}
          >
            <span className="type-pill">{item.type}</span>
            <span>
              <strong>{item.title}</strong>
              {item.due && (
                <div style={{ color: 'var(--text-faint)', fontSize: 12 }}>Due {item.due}</div>
              )}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{item.priority}</span>
          </button>
        ))}
      </div>

      <h3 style={{ margin: '8px 0 10px', fontSize: 14 }}>Boards you visit most</h3>
      <div className="pinned-boards">
        {boards.slice(0, 6).map((b) => (
          <button
            key={b.id}
            className="pin-card"
            onClick={() =>
              openTab({
                kind: 'board',
                title: b.name,
                boardId: b.id,
                viewMode: b.defaultView,
              })
            }
          >
            <h3>{b.name}</h3>
            <p>
              {b.folder} · {b.items.length} items · default {b.defaultView}
              {b.worksheet ? ' · worksheet' : ''}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
