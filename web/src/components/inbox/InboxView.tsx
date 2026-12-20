import { inboxItems } from '../../data/inbox'
import { getWorkplace } from '../../data/workplaces'
import { useApp } from '../../context/AppContext'

export function InboxView() {
  const { openTab, setWorkplaceId } = useApp()
  return (
    <div>
      <div className="board-title-row" style={{ marginBottom: 16 }}>
        <div>
          <div className="crumb">Cross-module BPA</div>
          <h1 className="board-title">Inbox</h1>
          <p className="board-desc">
            Approvals, exceptions, mentions, and compliance deadlines with deep links into boards
            and hubs.
          </p>
        </div>
      </div>
      <div className="inbox-list">
        {inboxItems.map((item) => (
          <button
            key={item.id}
            className="inbox-item"
            onClick={() => {
              setWorkplaceId(item.workplaceId)
              if (item.studentId) {
                openTab({ kind: 'student', title: 'Student Hub', studentId: item.studentId })
              } else if (item.boardId) {
                openTab({ kind: 'board', title: getWorkplace(item.workplaceId).shortName, boardId: item.boardId })
              } else {
                openTab({ kind: 'home', title: 'Home' })
              }
            }}
          >
            <span className="type-pill">{item.type}</span>
            <span>
              <strong>{item.title}</strong>
              <div style={{ color: 'var(--text-faint)', fontSize: 12 }}>
                {getWorkplace(item.workplaceId).name}
                {item.due ? ` · due ${item.due}` : ''}
              </div>
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: item.priority === 'high' ? 'var(--danger)' : 'var(--text-muted)' }}>
              {item.priority}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function MyWorkView() {
  const { openTab, boards } = useApp()
  const mine = boards.flatMap((b) =>
    b.items
      .filter((i) => i.values.owner === 'p1')
      .map((i) => ({ board: b, item: i })),
  )

  return (
    <div>
      <div className="board-title-row" style={{ marginBottom: 16 }}>
        <div>
          <div className="crumb">Assigned to Amelia Chen</div>
          <h1 className="board-title">My Work</h1>
          <p className="board-desc">Items across boards where you are the owner.</p>
        </div>
      </div>
      <div className="inbox-list">
        {mine.map(({ board, item }) => (
          <button
            key={item.id}
            className="inbox-item"
            onClick={() =>
              openTab({
                kind: 'board',
                title: board.name,
                boardId: board.id,
                viewMode: board.defaultView,
              })
            }
          >
            <span className="type-pill">{board.name}</span>
            <span>
              <strong>{item.name}</strong>
              <div style={{ color: 'var(--text-faint)', fontSize: 12 }}>
                Status {String(item.values.status)}
              </div>
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Open board</span>
          </button>
        ))}
      </div>
    </div>
  )
}
