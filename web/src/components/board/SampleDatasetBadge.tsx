import { Database } from 'lucide-react'

export type DatasetSyncStatus = 'in-sync' | 'syncing' | 'stale'

const statusLabels: Record<DatasetSyncStatus, string> = {
  'in-sync': 'In sync',
  syncing: 'Syncing',
  stale: 'Stale',
}

export function SampleDatasetBadge({ status = 'in-sync' }: { status?: DatasetSyncStatus }) {
  const label = statusLabels[status]
  return (
    <span
      className={`dataset-badge ${status}`}
      role="status"
      title={`This board is showing the sample training dataset, not live data. Sync status: ${label}.`}
    >
      <Database size={12} aria-hidden="true" />
      <span>Sample dataset</span>
      <span className="dataset-badge-sep" aria-hidden="true">
        ·
      </span>
      <span className="dataset-badge-dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
