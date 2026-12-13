import { useEffect, useState } from 'react'
import type { ClockData } from '../types'

interface WorldClockProps {
  clock: ClockData
  onRemove: (id: number) => void
}

function WorldClock({ clock, onRemove }: WorldClockProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  const now = currentTime
  const utc = now.getTime() + now.getTimezoneOffset() * 60000

  const cityTime = new Date(
    utc + clock.timezone * 3600000
  )

  const time = cityTime.toLocaleTimeString('ru-RU', {
    timeZone: 'UTC',
    hour12: false,
  })

  const date = cityTime.toLocaleDateString('ru-RU', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  })

  return (
    <article className="clock-card">
      <div className="clock-info">
        <div className="city-name">{clock.city}</div>

        <div className="timezone">
          UTC{clock.timezone >= 0 ? '+' : ''}
          {clock.timezone}
        </div>

        <div className="clock-date">{date}</div>
      </div>

      <div className="clock-right">
        <div className="clock-time">{time}</div>

        <button
          className="remove-button"
          type="button"
          onClick={() => onRemove(clock.id)}
          aria-label={`Удалить часы города ${clock.city}`}
          title="Удалить часы"
        >
          ×
        </button>
      </div>
    </article>
  )
}

export default WorldClock
