import WorldClock from './WorldClock'
import type { ClockData } from '../types'

interface WorldClockListProps {
  clocks: ClockData[]
  onRemove: (id: number) => void
}

function WorldClockList({
  clocks,
  onRemove,
}: WorldClockListProps) {
  if (clocks.length === 0) {
    return (
      <div className="empty-state">
        <span>🌍</span>
        <p>Пока нет добавленных городов</p>
        <small>Выберите город выше, чтобы добавить часы</small>
      </div>
    )
  }

  return (
    <div className="clock-list">
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          clock={clock}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}

export default WorldClockList
