import type { Person } from '../types'

export const people: Person[] = [
  { id: 'p1', name: 'Amelia Chen', initials: 'AC', role: 'Admissions Officer', avatarColor: '#FDAB3D' },
  { id: 'p2', name: 'Jordan Blake', initials: 'JB', role: 'Student Administrator', avatarColor: '#00C875' },
  { id: 'p3', name: 'Priya Nair', initials: 'PN', role: 'Finance Officer', avatarColor: '#E2445C' },
  { id: 'p4', name: 'Marcus Lee', initials: 'ML', role: 'Timetabler', avatarColor: '#A25DDC' },
  { id: 'p5', name: 'Sofia Rossi', initials: 'SR', role: 'Case Officer', avatarColor: '#579BFC' },
  { id: 'p6', name: 'Noah Patel', initials: 'NP', role: 'Faculty Manager', avatarColor: '#FF5AC4' },
  { id: 'p7', name: 'Elena Vargas', initials: 'EV', role: 'Progression Lead', avatarColor: '#037F4C' },
  { id: 'p8', name: 'Tom Hughes', initials: 'TH', role: 'Academic Planner', avatarColor: '#FF642E' },
]

export function getPerson(id: string | null | undefined) {
  if (!id) return null
  return people.find((p) => p.id === id) ?? null
}
