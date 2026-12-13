import { useState } from 'react'
import type { FormEvent } from 'react'

interface WorldClockFormProps {
  onAdd: (city: string, timezone: number) => void
}

function WorldClockForm({ onAdd }: WorldClockFormProps) {
  const [city, setCity] = useState('')
  const [timezone, setTimezone] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedCity = city.trim()
    const offset = Number(timezone)

    if (!trimmedCity || timezone === '' || !Number.isFinite(offset)) {
      return
    }

    if (offset < -12 || offset > 14) {
      return
    }

    onAdd(trimmedCity, offset)

    setCity('')
    setTimezone('')
  }

  return (
    <form className="clock-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="city">Название города</label>

        <input
          id="city"
          type="text"
          placeholder="Например, Нью-Йорк"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="timezone">Смещение от UTC (часы)</label>

        <input
          id="timezone"
          type="number"
          placeholder="Например, -5"
          value={timezone}
          onChange={(event) => setTimezone(event.target.value)}
          min="-12"
          max="14"
          step="0.5"
          required
        />
      </div>

      <button type="submit" disabled={!city.trim() || timezone === ''}>
        <span>+</span> Добавить
      </button>
    </form>
  )
}

export default WorldClockForm
