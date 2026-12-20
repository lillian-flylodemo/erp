import { getBoardsForWorkplace } from '../../data/boards'
import { getWorkplace, workplaces } from '../../data/workplaces'
import { useApp } from '../../context/AppContext'
import type { BoardFolder } from '../../types'

const folderOrder: { id: BoardFolder; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'operate', label: 'Operate' },
  { id: 'enquire', label: 'Enquire' },
  { id: 'configure', label: 'Configure' },
]

const folderColors: Record<BoardFolder, string> = {
  work: '#579BFC',
  operate: '#6161FF',
  enquire: '#00C875',
  configure: '#9AADBD',
}

export function BoardSidebar() {
  const { workplaceId, setWorkplaceId, openTab, tabs, activeTabId } = useApp()
  const workplace = getWorkplace(workplaceId)
  const boards = getBoardsForWorkplace(workplaceId)
  const activeTab = tabs.find((t) => t.id === activeTabId)

  return (
    <aside className="board-sidebar" aria-label="Boards">
      <div className="sidebar-header">
        <div className="sidebar-kicker">Workplace</div>
        <select
          className="workplace-select"
          value={workplaceId}
          onChange={(e) => {
            setWorkplaceId(e.target.value)
            openTab({ kind: 'home', title: 'Home' })
          }}
          aria-label="Switch workplace"
        >
          {workplaces.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>
        <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>
          {workplace.homeSubtitle}
        </p>
      </div>
      <div className="sidebar-scroll">
        <button
          className={`board-link ${activeTab?.kind === 'home' ? 'active' : ''}`}
          onClick={() => openTab({ kind: 'home', title: 'Home' })}
        >
          <span className="board-dot" style={{ background: workplace.accent }} />
          Workplace home
        </button>
        {folderOrder.map((folder) => {
          const items = boards.filter((b) => b.folder === folder.id)
          if (items.length === 0) return null
          return (
            <div key={folder.id}>
              <div className="folder-label">{folder.label}</div>
              {items.map((board) => (
                <button
                  key={board.id}
                  className={`board-link ${
                    activeTab?.kind === 'board' && activeTab.boardId === board.id ? 'active' : ''
                  }`}
                  onClick={() =>
                    openTab({
                      kind: 'board',
                      title: board.name,
                      boardId: board.id,
                      viewMode: board.defaultView,
                    })
                  }
                >
                  <span className="board-dot" style={{ background: folderColors[folder.id] }} />
                  {board.name}
                </button>
              ))}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
