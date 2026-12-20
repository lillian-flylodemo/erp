import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function WorkspaceTabs() {
  const { tabs, activeTabId, setActiveTabId, closeTab } = useApp()

  return (
    <div className="workspace-tabs" role="tablist" aria-label="Open workspaces">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`ws-tab ${tab.id === activeTabId ? 'active' : ''}`}
          role="tab"
          aria-selected={tab.id === activeTabId}
        >
          <button
            style={{ border: 0, background: 'transparent', padding: 0, font: 'inherit', color: 'inherit' }}
            onClick={() => setActiveTabId(tab.id)}
          >
            {tab.title}
          </button>
          {tabs.length > 1 && (
            <button
              className="ws-tab-close"
              aria-label={`Close ${tab.title}`}
              onClick={() => closeTab(tab.id)}
            >
              <X size={14} />
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
