import { useEffect, useMemo, useRef, useState } from 'react'
import { searchStudents } from '../../data/students'
import { boards } from '../../data/boards'
import { useApp } from '../../context/AppContext'

export function SearchModal() {
  const { searchOpen, setSearchOpen, openTab } = useApp()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) {
      setQuery('')
      queueMicrotask(() => inputRef.current?.focus())
    }
  }, [searchOpen])

  const students = useMemo(() => searchStudents(query).slice(0, 6), [query])
  const matchedBoards = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return boards.slice(0, 4)
    return boards.filter((b) => b.name.toLowerCase().includes(q)).slice(0, 6)
  }, [query])

  if (!searchOpen) return null

  return (
    <div className="search-overlay" onClick={() => setSearchOpen(false)}>
      <div
        className="search-modal"
        role="dialog"
        aria-label="Global search"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          placeholder="Search students, applications, boards, invoices…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="search-results">
          <div className="folder-label" style={{ padding: '12px 18px 4px' }}>
            Students
          </div>
          {students.map((s) => (
            <button
              key={s.id}
              className="search-row"
              onClick={() => {
                openTab({ kind: 'student', title: s.name, studentId: s.id })
                setSearchOpen(false)
              }}
            >
              <span>
                <strong>{s.name}</strong>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{s.program}</div>
              </span>
              <span className="mono">{s.studentId}</span>
            </button>
          ))}
          <div className="folder-label" style={{ padding: '12px 18px 4px' }}>
            Boards
          </div>
          {matchedBoards.map((b) => (
            <button
              key={b.id}
              className="search-row"
              onClick={() => {
                openTab({
                  kind: 'board',
                  title: b.name,
                  boardId: b.id,
                  viewMode: b.defaultView,
                })
                setSearchOpen(false)
              }}
            >
              <span>{b.name}</span>
              <span style={{ color: 'var(--text-faint)', fontSize: 12 }}>{b.workplaceId}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
