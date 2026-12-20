import { useApp } from '../../context/AppContext'

export function EnvBanner() {
  const { environment, setEnvironment } = useApp()
  if (environment === 'prod') return null
  return (
    <div className={`env-banner ${environment}`} role="status" aria-live="polite">
      <span>
        {environment === 'train' ? 'TRAINING ENVIRONMENT' : 'DEVELOPMENT ENVIRONMENT'} — sample campus
        data, not production
      </span>
      <select
        value={environment}
        onChange={(e) => setEnvironment(e.target.value as 'prod' | 'train' | 'dev')}
        aria-label="Environment"
      >
        <option value="train">Train</option>
        <option value="dev">Dev</option>
        <option value="prod">Prod (hide banner)</option>
      </select>
      <span className="sample-tag">Sample data · K8s</span>
    </div>
  )
}
