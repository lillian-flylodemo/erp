export type Density = 'comfortable' | 'compact'
export type BoardViewMode = 'table' | 'kanban' | 'timeline' | 'calendar' | 'chart' | 'dashboard'
export type Environment = 'prod' | 'train' | 'dev'
export type BoardFolder = 'work' | 'operate' | 'enquire' | 'configure'

export interface StatusOption {
  id: string
  label: string
  color: string
}

export interface Person {
  id: string
  name: string
  initials: string
  role?: string
  avatarColor: string
}

export interface BoardColumn {
  id: string
  name: string
  type: 'status' | 'person' | 'date' | 'text' | 'number' | 'dropdown' | 'files' | 'checkbox'
  width?: number
}

export interface BoardItem {
  id: string
  name: string
  groupId: string
  values: Record<string, string | number | boolean | null>
  studentId?: string
  subitems?: { id: string; name: string; detail?: string }[]
  updates?: { id: string; author: string; body: string; at: string; system?: boolean }[]
  blockedReason?: string
}

export interface BoardGroup {
  id: string
  name: string
  color: string
  collapsed?: boolean
}

export interface Board {
  id: string
  name: string
  workplaceId: string
  folder: BoardFolder
  description?: string
  defaultView: BoardViewMode
  worksheet?: boolean
  columns: BoardColumn[]
  statuses: StatusOption[]
  groups: BoardGroup[]
  items: BoardItem[]
}

export interface Workplace {
  id: string
  name: string
  shortName: string
  homeTitle: string
  homeSubtitle: string
  accent: string
  boardIds: string[]
  widgets: { id: string; title: string; value: string; hint: string; tone: 'neutral' | 'warn' | 'ok' | 'danger' }[]
}

export interface StudentHold {
  type: 'financial' | 'academic' | 'compliance'
  label: string
  detail: string
}

export interface Student {
  id: string
  studentId: string
  name: string
  preferredName?: string
  email: string
  campus: string
  faculty: string
  program: string
  status: string
  statusColor: string
  ownerId: string
  gpa?: number
  balance?: number
  citizenship: string
  holds: StudentHold[]
  study: { term: string; units: { code: string; title: string; status: string }[] }[]
  finance: { id: string; label: string; amount: number; status: string; due?: string }[]
  support: { id: string; title: string; status: string; owner: string }[]
  awards: { id: string; title: string; amount?: number; status: string }[]
  files: { id: string; name: string; kind: string }[]
  updates: { id: string; author: string; body: string; at: string; system?: boolean }[]
  audit: { id: string; actor: string; action: string; at: string }[]
}

export interface InboxItem {
  id: string
  title: string
  type: 'approval' | 'exception' | 'mention' | 'task' | 'compliance'
  workplaceId: string
  boardId?: string
  studentId?: string
  due?: string
  priority: 'high' | 'medium' | 'low'
}

export interface WorkspaceTab {
  id: string
  kind: 'home' | 'board' | 'student' | 'inbox' | 'mywork' | 'search'
  title: string
  boardId?: string
  studentId?: string
  viewMode?: BoardViewMode
}
