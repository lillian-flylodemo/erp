import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { boards as seedBoards } from '../data/boards'
import type {
  Board,
  BoardItem,
  BoardViewMode,
  Density,
  Environment,
  WorkspaceTab,
} from '../types'

interface Toast {
  id: string
  message: string
  tone?: 'ok' | 'warn' | 'danger'
}

interface AppState {
  environment: Environment
  setEnvironment: (env: Environment) => void
  workplaceId: string
  setWorkplaceId: (id: string) => void
  density: Density
  setDensity: (d: Density) => void
  boards: Board[]
  updateItemStatus: (boardId: string, itemId: string, statusId: string) => void
  selectedItem: { boardId: string; itemId: string } | null
  setSelectedItem: (sel: { boardId: string; itemId: string } | null) => void
  selectedIds: Set<string>
  toggleSelected: (itemId: string) => void
  clearSelected: () => void
  selectMany: (ids: string[]) => void
  tabs: WorkspaceTab[]
  activeTabId: string
  openTab: (tab: Omit<WorkspaceTab, 'id'> & { id?: string }) => void
  closeTab: (id: string) => void
  setActiveTabId: (id: string) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  toast: Toast | null
  showToast: (message: string, tone?: Toast['tone']) => void
  validateSelected: (boardId: string) => void
  approveSelected: (boardId: string) => void
  postSelected: (boardId: string) => void
  canPost: boolean
}

const AppContext = createContext<AppState | null>(null)

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

function deterministicTabId(tab: Omit<WorkspaceTab, 'id'> & { id?: string }) {
  if (tab.id) return tab.id
  if (tab.kind === 'board') return `tab-board-${tab.boardId}`
  if (tab.kind === 'student') return `tab-student-${tab.studentId}`
  return `tab-${tab.kind}`
}

function findLogicalTab(tabs: WorkspaceTab[], tab: Omit<WorkspaceTab, 'id'> & { id?: string }) {
  if (tab.kind === 'board') {
    return tabs.find((t) => t.kind === 'board' && t.boardId === tab.boardId)
  }
  if (tab.kind === 'student') {
    return tabs.find((t) => t.kind === 'student' && t.studentId === tab.studentId)
  }
  return tabs.find((t) => t.kind === tab.kind)
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [environment, setEnvironment] = useState<Environment>('train')
  const [workplaceId, setWorkplaceId] = useState('admissions')
  const [density, setDensity] = useState<Density>('compact')
  const [boards, setBoards] = useState<Board[]>(seedBoards)
  const [selectedItem, setSelectedItem] = useState<{ boardId: string; itemId: string } | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [tabs, setTabs] = useState<WorkspaceTab[]>([
    { id: 'tab-home', kind: 'home', title: 'Home' },
  ])
  const [activeTabId, setActiveTabId] = useState('tab-home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  // Demo segregation of duties: current user is preparer, not poster
  const canPost = workplaceId !== 'admissions' && workplaceId !== 'finance'

  const showToast = useCallback((message: string, tone: Toast['tone'] = 'ok') => {
    const id = uid('toast')
    setToast({ id, message, tone })
    window.setTimeout(() => setToast((t) => (t?.id === id ? null : t)), 3200)
  }, [])

  const openTab = useCallback((tab: Omit<WorkspaceTab, 'id'> & { id?: string }) => {
    // Deterministic ids keep this idempotent under React StrictMode double-invoke.
    const id = deterministicTabId(tab)
    setTabs((prev) => {
      if (findLogicalTab(prev, tab)) return prev
      if (prev.some((t) => t.id === id)) return prev
      return [...prev, { ...tab, id }]
    })
    setActiveTabId(id)
  }, [])

  const closeTab = useCallback(
    (id: string) => {
      setTabs((prev) => {
        if (prev.length === 1) return prev
        const idx = prev.findIndex((t) => t.id === id)
        const next = prev.filter((t) => t.id !== id)
        if (activeTabId === id) {
          const fallback = next[Math.max(0, idx - 1)] ?? next[0]
          setActiveTabId(fallback.id)
        }
        return next
      })
    },
    [activeTabId],
  )

  const updateItemStatus = useCallback(
    (boardId: string, itemId: string, statusId: string) => {
      setBoards((prev) =>
        prev.map((b) => {
          if (b.id !== boardId) return b
          return {
            ...b,
            items: b.items.map((item) => {
              if (item.id !== itemId) return item
              if (item.blockedReason) {
                showToast(item.blockedReason, 'danger')
                return item
              }
              return {
                ...item,
                values: { ...item.values, status: statusId },
                updates: [
                  {
                    id: uid('u'),
                    author: 'You',
                    body: `Status updated.`,
                    at: new Date().toISOString().slice(0, 16).replace('T', ' '),
                  },
                  ...(item.updates ?? []),
                ],
              }
            }),
          }
        }),
      )
    },
    [showToast],
  )

  const toggleSelected = useCallback((itemId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) next.delete(itemId)
      else next.add(itemId)
      return next
    })
  }, [])

  const clearSelected = useCallback(() => setSelectedIds(new Set()), [])
  const selectMany = useCallback((ids: string[]) => setSelectedIds(new Set(ids)), [])

  const bumpWorksheetStatus = useCallback(
    (boardId: string, from: string[], to: string, label: string) => {
      setBoards((prev) =>
        prev.map((b) => {
          if (b.id !== boardId) return b
          return {
            ...b,
            items: b.items.map((item) => {
              if (!selectedIds.has(item.id)) return item
              if (item.blockedReason) return item
              const current = String(item.values.status ?? '')
              if (!from.includes(current)) return item
              return {
                ...item,
                values: { ...item.values, status: to },
                updates: [
                  {
                    id: uid('u'),
                    author: 'You',
                    body: label,
                    at: new Date().toISOString().slice(0, 16).replace('T', ' '),
                    system: true,
                  },
                  ...(item.updates ?? []),
                ],
              } satisfies BoardItem
            }),
          }
        }),
      )
    },
    [selectedIds],
  )

  const validateSelected = useCallback(
    (boardId: string) => {
      if (selectedIds.size === 0) {
        showToast('Select rows to validate', 'warn')
        return
      }
      bumpWorksheetStatus(boardId, ['draft', 'exception'], 'validated', 'Validated selected lines.')
      showToast(`Validated ${selectedIds.size} row(s)`)
    },
    [bumpWorksheetStatus, selectedIds.size, showToast],
  )

  const approveSelected = useCallback(
    (boardId: string) => {
      if (selectedIds.size === 0) {
        showToast('Select rows to approve', 'warn')
        return
      }
      bumpWorksheetStatus(boardId, ['validated'], 'approved', 'Approved selected lines.')
      showToast(`Approved ${selectedIds.size} row(s)`)
    },
    [bumpWorksheetStatus, selectedIds.size, showToast],
  )

  const postSelected = useCallback(
    (boardId: string) => {
      if (!canPost) {
        showToast('Segregation of duties: preparer cannot post this worksheet.', 'danger')
        return
      }
      if (selectedIds.size === 0) {
        showToast('Select rows to post', 'warn')
        return
      }
      bumpWorksheetStatus(boardId, ['approved', 'validated'], 'posted', 'Posted to ledger of record.')
      showToast(`Posted ${selectedIds.size} row(s)`)
      clearSelected()
    },
    [bumpWorksheetStatus, canPost, clearSelected, selectedIds.size, showToast],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if (typing) return
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setSelectedItem(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    clearSelected()
    setSelectedItem(null)
  }, [workplaceId, clearSelected])

  const value = useMemo<AppState>(
    () => ({
      environment,
      setEnvironment,
      workplaceId,
      setWorkplaceId,
      density,
      setDensity,
      boards,
      updateItemStatus,
      selectedItem,
      setSelectedItem,
      selectedIds,
      toggleSelected,
      clearSelected,
      selectMany,
      tabs,
      activeTabId,
      openTab,
      closeTab,
      setActiveTabId,
      searchOpen,
      setSearchOpen,
      toast,
      showToast,
      validateSelected,
      approveSelected,
      postSelected,
      canPost,
    }),
    [
      environment,
      workplaceId,
      density,
      boards,
      updateItemStatus,
      selectedItem,
      selectedIds,
      toggleSelected,
      clearSelected,
      selectMany,
      tabs,
      activeTabId,
      openTab,
      closeTab,
      searchOpen,
      toast,
      showToast,
      validateSelected,
      approveSelected,
      postSelected,
      canPost,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export type { BoardViewMode }
