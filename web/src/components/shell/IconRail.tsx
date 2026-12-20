import {
  Home,
  Inbox,
  Search,
  Star,
  Briefcase,
  CheckSquare,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function IconRail() {
  const { openTab, setSearchOpen, activeTabId, tabs } = useApp()
  const active = tabs.find((t) => t.id === activeTabId)

  return (
    <aside className="icon-rail" aria-label="Primary navigation">
      <div className="rail-logo" title="Campus ERP">
        CE
      </div>
      <button
        className={`rail-btn ${active?.kind === 'home' ? 'active' : ''}`}
        title="Home"
        aria-label="Home"
        onClick={() => openTab({ kind: 'home', title: 'Home' })}
      >
        <Home size={20} />
      </button>
      <button
        className={`rail-btn ${active?.kind === 'mywork' ? 'active' : ''}`}
        title="My Work"
        aria-label="My Work"
        onClick={() => openTab({ kind: 'mywork', title: 'My Work' })}
      >
        <CheckSquare size={20} />
      </button>
      <button
        className={`rail-btn ${active?.kind === 'inbox' ? 'active' : ''}`}
        title="Inbox"
        aria-label="Inbox"
        onClick={() => openTab({ kind: 'inbox', title: 'Inbox' })}
      >
        <Inbox size={20} />
      </button>
      <button
        className="rail-btn"
        title="Search (/)"
        aria-label="Search"
        onClick={() => setSearchOpen(true)}
      >
        <Search size={20} />
      </button>
      <button className="rail-btn" title="Favorites" aria-label="Favorites" disabled>
        <Star size={20} />
      </button>
      <button
        className="rail-btn"
        title="Workplaces"
        aria-label="Workplaces"
        onClick={() => openTab({ kind: 'home', title: 'Home' })}
      >
        <Briefcase size={20} />
      </button>
      <div className="rail-spacer" />
      <button className="rail-avatar" title="Amelia Chen · Admissions Officer" aria-label="Current user">
        AC
      </button>
    </aside>
  )
}
