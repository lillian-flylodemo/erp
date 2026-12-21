import { useEffect, useState } from 'react'
import { getStudent } from '../../data/students'
import { getPerson } from '../../data/people'
import { useApp } from '../../context/AppContext'
import { PersonCell } from '../PersonCell'

const tabs = [
  'Overview',
  'Study',
  'Finance',
  'Support',
  'Awards',
  'Files',
  'Updates',
  'Audit',
] as const

type HubTab = (typeof tabs)[number]

export function StudentHub({ studentId }: { studentId: string }) {
  const student = getStudent(studentId)
  const { openTab, showToast } = useApp()
  const [tab, setTab] = useState<HubTab>('Overview')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const copied = copiedId === studentId

  useEffect(() => {
    if (!copiedId) return
    const timer = window.setTimeout(() => setCopiedId(null), 2000)
    return () => window.clearTimeout(timer)
  }, [copiedId])

  if (!student) return <div className="empty">Student not found.</div>
  const owner = getPerson(student.ownerId)

  const copyStudentId = async () => {
    try {
      await navigator.clipboard.writeText(student.studentId)
      setCopiedId(studentId)
    } catch {
      showToast('Could not copy student ID', 'danger')
    }
  }

  return (
    <div className="hub">
      <header className="hub-header">
        <div className="hub-top">
          <div className="hub-identity">
            <div className="hub-avatar" style={{ background: student.statusColor }}>
              {student.name
                .split(' ')
                .map((p) => p[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div>
              <div className="crumb">Student Person Hub</div>
              <h1 className="board-title" style={{ fontSize: 26 }}>
                {student.name}
              </h1>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
                <span className="mono">{student.studentId}</span>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '1px 8px', fontSize: 12 }}
                  onClick={copyStudentId}
                  aria-label={`Copy Student ID ${student.studentId}`}
                  title="Copy Student ID"
                  aria-live="polite"
                >
                  {copied ? 'Copied' : 'Copy Student ID'}
                </button>
                <span
                  className="status-label"
                  style={{ background: student.statusColor, minWidth: 'auto' }}
                >
                  {student.status}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                  {student.program} · {student.campus}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <PersonCell personId={owner?.id} />
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn"
                onClick={() =>
                  openTab({
                    kind: 'board',
                    title: 'Enrolment Exceptions',
                    boardId: 'enrol-exceptions',
                  })
                }
              >
                Enrol
              </button>
              <button
                className="btn"
                onClick={() =>
                  openTab({ kind: 'board', title: 'Cases', boardId: 'cases-board' })
                }
              >
                Raise case
              </button>
              <button
                className="btn primary"
                onClick={() =>
                  openTab({ kind: 'board', title: 'Debtor Accounts', boardId: 'debtors' })
                }
              >
                Adjust fees
              </button>
            </div>
          </div>
        </div>

        {student.holds.length > 0 && (
          <div className="holds-bar" aria-label="Active holds">
            {student.holds.map((h) => (
              <div key={h.label} className={`hold-chip ${h.type}`} title={h.detail}>
                {h.type}: {h.label}
              </div>
            ))}
          </div>
        )}

        <div className="hub-tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t}
              className={`hub-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      <div className="hub-panel">
        {tab === 'Overview' && (
          <div className="hub-grid">
            <div className="hub-card">
              <h4>Identity</h4>
              <div className="list-row">
                <span>Email</span>
                <span>{student.email}</span>
              </div>
              <div className="list-row">
                <span>Citizenship</span>
                <span>{student.citizenship}</span>
              </div>
              <div className="list-row">
                <span>Faculty</span>
                <span>{student.faculty}</span>
              </div>
            </div>
            <div className="hub-card">
              <h4>Snapshot</h4>
              <div className="list-row">
                <span>GPA</span>
                <span className="mono">{student.gpa ?? '—'}</span>
              </div>
              <div className="list-row">
                <span>Balance</span>
                <span className="mono">
                  {student.balance == null
                    ? '—'
                    : student.balance.toLocaleString(undefined, {
                        style: 'currency',
                        currency: 'AUD',
                      })}
                </span>
              </div>
              <div className="list-row">
                <span>Open support</span>
                <span>{student.support.length}</span>
              </div>
            </div>
            <div className="hub-card">
              <h4>Open tasks</h4>
              {student.updates.slice(0, 3).map((u) => (
                <div key={u.id} className="list-row">
                  <span>{u.body}</span>
                </div>
              ))}
            </div>
            <div className="hub-card">
              <h4>Quick act</h4>
              <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)' }}>
                Identify → Hub → Act. Actions respect holds and segregation of duties.
              </p>
              <button
                className="btn"
                onClick={() =>
                  showToast(
                    student.holds.length
                      ? `Blocked by hold: ${student.holds[0].label}`
                      : 'Action allowed — draft created',
                    student.holds.length ? 'danger' : 'ok',
                  )
                }
              >
                Test policy gate
              </button>
            </div>
          </div>
        )}

        {tab === 'Study' &&
          student.study.map((block) => (
            <div key={block.term} style={{ marginBottom: 16 }}>
              <h4 style={{ margin: '0 0 8px' }}>{block.term}</h4>
              {block.units.map((u) => (
                <div key={u.code} className="list-row">
                  <span>
                    <span className="mono">{u.code}</span> · {u.title}
                  </span>
                  <span>{u.status}</span>
                </div>
              ))}
            </div>
          ))}

        {tab === 'Finance' &&
          (student.finance.length === 0 ? (
            <div className="empty">No finance lines.</div>
          ) : (
            student.finance.map((f) => (
              <div key={f.id} className="list-row">
                <span>
                  {f.label}
                  {f.due ? ` · due ${f.due}` : ''}
                </span>
                <span className="mono">
                  {f.amount.toLocaleString(undefined, { style: 'currency', currency: 'AUD' })} ·{' '}
                  {f.status}
                </span>
              </div>
            ))
          ))}

        {tab === 'Support' &&
          (student.support.length === 0 ? (
            <div className="empty">No open cases.</div>
          ) : (
            student.support.map((s) => (
              <div key={s.id} className="list-row">
                <span>{s.title}</span>
                <span>
                  {s.status} · {s.owner}
                </span>
              </div>
            ))
          ))}

        {tab === 'Awards' &&
          (student.awards.length === 0 ? (
            <div className="empty">No awards.</div>
          ) : (
            student.awards.map((a) => (
              <div key={a.id} className="list-row">
                <span>{a.title}</span>
                <span>
                  {a.amount
                    ? a.amount.toLocaleString(undefined, { style: 'currency', currency: 'AUD' })
                    : ''}{' '}
                  {a.status}
                </span>
              </div>
            ))
          ))}

        {tab === 'Files' &&
          (student.files.length === 0 ? (
            <div className="empty">No files.</div>
          ) : (
            student.files.map((f) => (
              <div key={f.id} className="list-row">
                <span>{f.name}</span>
                <span>{f.kind}</span>
              </div>
            ))
          ))}

        {tab === 'Updates' &&
          student.updates.map((u) => (
            <div key={u.id} className="update">
              <div className="meta">
                {u.author} · {u.at}
                {u.system ? ' · system' : ''}
              </div>
              <div>{u.body}</div>
            </div>
          ))}

        {tab === 'Audit' &&
          student.audit.map((a) => (
            <div key={a.id} className="list-row">
              <span>
                <strong>{a.actor}</strong> — {a.action}
              </span>
              <span className="mono">{a.at}</span>
            </div>
          ))}
      </div>
    </div>
  )
}
