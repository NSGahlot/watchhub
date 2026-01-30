import { WATCH_STATUSES } from '../../utils/constants'

const tabs = [
  { label: 'Want to Watch', value: WATCH_STATUSES.WANT },
  { label: 'Watching', value: WATCH_STATUSES.WATCHING },
  { label: 'Completed', value: WATCH_STATUSES.COMPLETED }
]

const WatchlistTabs = ({ active, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={
            active === tab.value
              ? 'btn-primary'
              : 'btn-ghost'
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default WatchlistTabs
