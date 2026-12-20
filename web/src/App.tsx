import { AppProvider, useApp } from './context/AppContext'
import { IconRail } from './components/shell/IconRail'
import { BoardSidebar } from './components/shell/BoardSidebar'
import { WorkspaceTabs } from './components/shell/WorkspaceTabs'
import { EnvBanner } from './components/shell/EnvBanner'
import { SearchModal } from './components/shell/SearchModal'
import { BoardView } from './components/board/BoardView'
import { ItemPanel } from './components/board/ItemPanel'
import { WorkplaceHome } from './components/home/WorkplaceHome'
import { StudentHub } from './components/hub/StudentHub'
import { InboxView, MyWorkView } from './components/inbox/InboxView'
import { ErpGrammarStrip } from './components/grammar/ErpGrammarStrip'

function Stage() {
  const { tabs, activeTabId, toast, selectedItem } = useApp()
  const active = tabs.find((t) => t.id === activeTabId) ?? tabs[0]

  return (
    <div className="main-stage">
      <WorkspaceTabs />
      <div className="stage-content">
        <div className="stage-main">
          {(active.kind === 'home' || active.kind === 'board') && <ErpGrammarStrip />}
          {active.kind === 'home' && <WorkplaceHome />}
          {active.kind === 'board' && active.boardId && (
            <BoardView boardId={active.boardId} initialView={active.viewMode} />
          )}
          {active.kind === 'student' && active.studentId && (
            <StudentHub studentId={active.studentId} />
          )}
          {active.kind === 'inbox' && <InboxView />}
          {active.kind === 'mywork' && <MyWorkView />}
        </div>
        {selectedItem && active.kind === 'board' && <ItemPanel />}
      </div>
      {toast && <div className={`toast ${toast.tone ?? ''}`}>{toast.message}</div>}
    </div>
  )
}

function Shell() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <EnvBanner />
      <div className="app-shell" style={{ flex: 1, minHeight: 0 }}>
        <IconRail />
        <BoardSidebar />
        <Stage />
      </div>
      <SearchModal />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
