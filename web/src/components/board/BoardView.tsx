import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  Download,
  Plus,
  ShieldCheck,
  Send,
  Rows3,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import type { BoardViewMode } from '../../types'
import { getWorkplace } from '../../data/workplaces'
import { TableView } from './TableView'
import { SampleDatasetBadge } from './SampleDatasetBadge'
import { KanbanView } from './KanbanView'
import { TimelineView, CalendarView, ChartView, DashboardView } from './AltViews'

const views: { id: BoardViewMode; label: string }[] = [
  { id: 'table', label: 'Main Table' },
  { id: 'kanban', label: 'Kanban' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'chart', label: 'Chart' },
  { id: 'dashboard', label: 'Dashboard' },
]

export function BoardView({ boardId, initialView }: { boardId: string; initialView?: BoardViewMode }) {
  const {
    boards,
    workplaceId,
    density,
    setDensity,
    selectedIds,
    validateSelected,
    approveSelected,
    postSelected,
    canPost,
    showToast,
  } = useApp()
  const board = boards.find((b) => b.id === boardId)
  const workplace = getWorkplace(workplaceId)
  const [view, setView] = useState<BoardViewMode>(initialView ?? board?.defaultView ?? 'table')

  const blockedSelected = useMemo(() => {
    if (!board) return 0
    return board.items.filter((i) => selectedIds.has(i.id) && i.blockedReason).length
  }, [board, selectedIds])

  if (!board) {
    return <div className="empty">Board not found.</div>
  }

  return (
    <div>
      <header className="board-header">
        <div className="board-title-row">
          <div>
            <div className="crumb">
              {workplace.name} / {board.folder}
            </div>
            <h1 className="board-title">{board.name}</h1>
            {board.description && <p className="board-desc">{board.description}</p>}
          </div>
          <div className="sample-tag">Monday-inspired board · ERP posting</div>
        </div>

        {blockedSelected > 0 && (
          <div className="policy-banner">
            {blockedSelected} selected row(s) blocked by policy/holds — they will be skipped on
            Validate/Post.
          </div>
        )}

        <div className="board-toolbar">
          <div className="view-tabs" role="tablist" aria-label="Board views">
            {views.map((v) => (
              <button
                key={v.id}
                className={`view-tab ${view === v.id ? 'active' : ''}`}
                onClick={() => setView(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
          <button className="btn" onClick={() => showToast('New item draft saved locally', 'ok')}>
            <Plus size={14} /> New Item
          </button>
          <button
            className="btn"
            onClick={() =>
              showToast('Automation: when status → Ready, create Inbox task', 'ok')
            }
          >
            Automate
          </button>
          {board.worksheet && (
            <>
              <button className="btn" onClick={() => validateSelected(board.id)}>
                <ShieldCheck size={14} /> Validate
              </button>
              <button className="btn" onClick={() => approveSelected(board.id)}>
                <CheckCircle2 size={14} /> Approve
              </button>
              <button
                className="btn primary"
                disabled={!canPost && (workplaceId === 'admissions' || workplaceId === 'finance')}
                title={
                  !canPost ? 'Segregation of duties: preparer cannot post' : 'Post selected'
                }
                onClick={() => postSelected(board.id)}
              >
                <Send size={14} /> Post
              </button>
            </>
          )}
          <button className="btn" onClick={() => showToast('Exported CSV (sample)', 'ok')}>
            <Download size={14} /> Export
          </button>
          <button
            className="btn"
            onClick={() => setDensity(density === 'compact' ? 'comfortable' : 'compact')}
          >
            <Rows3 size={14} /> {density === 'compact' ? 'Comfortable' : 'Compact'}
          </button>
          {board.workplaceId === 'admissions' && <SampleDatasetBadge />}
          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-faint)' }}>
            {selectedIds.size} selected
          </span>
        </div>
      </header>

      {view === 'table' && <TableView board={board} />}
      {view === 'kanban' && <KanbanView board={board} />}
      {view === 'timeline' && <TimelineView board={board} />}
      {view === 'calendar' && <CalendarView board={board} />}
      {view === 'chart' && <ChartView board={board} />}
      {view === 'dashboard' && <DashboardView board={board} />}
    </div>
  )
}
