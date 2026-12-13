import { useState } from 'react'
import WorldClockForm from './components/WorldClockForm'
import WorldClockList from './components/WorldClockList'
import type { ClockData } from './types'

function App() {
  const [clocks, setClocks] = useState<ClockData[]>([
    {
      id: 1,
      city: 'Москва',
      timezone: 3,
    },
    {
      id: 2,
      city: 'Лондон',
      timezone: 0,
    },
    {
      id: 3,
      city: 'Токио',
      timezone: 9,
    },
  ])

  const addClock = (city: string, timezone: number) => {
    const newClock: ClockData = {
      id: Date.now(),
      city,
      timezone,
    }

    setClocks((previousClocks) => [
      ...previousClocks,
      newClock,
    ])
  }

  const removeClock = (id: number) => {
    setClocks((previousClocks) =>
      previousClocks.filter((clock) => clock.id !== id)
    )
  }

  return (
    <main className="app">
      <header className="header">
        <div className="header-label">
          <span className="header-dot"></span>
          WORLD TIME
        </div>

        <h1>Мировые часы</h1>

        <p className="subtitle">
          Время в разных уголках нашей планеты
        </p>
      </header>

      <section className="content">
        <WorldClockForm onAdd={addClock} />

        <div className="section-heading">
          <h2>Выбранные города</h2>

          <span className="clock-count">
            {clocks.length} {clocks.length === 1 ? 'город' : 'города'}
          </span>
        </div>

        <WorldClockList
          clocks={clocks}
          onRemove={removeClock}
        />

        <footer>
          Время обновляется автоматически каждую секунду
        </footer>
      </section>
    </main>
  )
}

export default App
