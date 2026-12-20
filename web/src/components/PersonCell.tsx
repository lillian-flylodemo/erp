import { getPerson } from '../data/people'

export function PersonCell({ personId }: { personId: string | null | undefined }) {
  const person = getPerson(personId)
  if (!person) return <span style={{ color: 'var(--text-faint)' }}>—</span>
  return (
    <span className="person-cell">
      <span className="avatar" style={{ background: person.avatarColor }}>
        {person.initials}
      </span>
      <span>{person.name.split(' ')[0]}</span>
    </span>
  )
}
