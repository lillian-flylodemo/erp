/** Lightweight reference strip documenting the five ERP patterns in Monday UX. */
export function ErpGrammarStrip() {
  const patterns = [
    { name: 'Identify → Hub → Act', tip: 'Search / → Student Hub → board actions' },
    { name: 'Queue → Worksheet → Post', tip: 'Multi-select → Validate → Approve → Post' },
    { name: 'Form + policy', tip: 'Blocked status shows policy banner' },
    { name: 'Enquiry browser', tip: 'Locked enquire boards + Chart views' },
    { name: 'Task / BPA inbox', tip: 'Inbox + My Work deep links' },
  ]
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 12,
      }}
      aria-label="ERP interaction patterns"
    >
      {patterns.map((p) => (
        <span
          key={p.name}
          title={p.tip}
          style={{
            fontSize: 11,
            fontWeight: 650,
            color: 'var(--text-muted)',
            background: 'white',
            border: '1px solid var(--border-soft)',
            borderRadius: 999,
            padding: '4px 10px',
          }}
        >
          {p.name}
        </span>
      ))}
    </div>
  )
}
