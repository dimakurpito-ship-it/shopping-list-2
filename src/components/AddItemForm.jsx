import { useState } from 'react'
import { categoryColors } from '../categories.js'

const defaultCategory = 'Інше'

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [category, setCategory] = useState(defaultCategory)
  const [error, setError] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = name.trim()
    const number = Number(quantity)

    if (!trimmedName) {
      setError({ field: 'name', message: 'Введи назву товару.' })
      event.currentTarget.elements.name.focus()
      return
    }

    if (!Number.isInteger(number) || number < 1 || number > 99) {
      setError({ field: 'quantity', message: 'Введи цілу кількість від 1 до 99.' })
      event.currentTarget.elements.quantity.focus()
      return
    }

    onAdd({ name: trimmedName, quantity: number, category })
    setName('')
    setQuantity('1')
    setCategory(defaultCategory)
    setError(null)
  }

  return (
    <section className="panel form-panel" aria-labelledby="add-item-title">
      <h2 className="panel-title" id="add-item-title">Новий товар</h2>
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <div className="form-fields">
          <div className="form-field">
            <label htmlFor="item-name">Назва товару</label>
            <input
              id="item-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Наприклад, молоко"
              autoComplete="off"
              required
              aria-invalid={error?.field === 'name'}
              aria-describedby={error?.field === 'name' ? 'add-item-error' : undefined}
            />
          </div>
          <div className="form-field quantity-field">
            <label htmlFor="item-quantity">Кількість</label>
            <input
              id="item-quantity"
              name="quantity"
              type="number"
              min="1"
              max="99"
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
              aria-invalid={error?.field === 'quantity'}
              aria-describedby={error?.field === 'quantity' ? 'add-item-error' : undefined}
            />
          </div>
          <div className="form-field category-field">
            <label htmlFor="item-category">Категорія</label>
            <select
              id="item-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {Object.keys(categoryColors).map((label) => (
                <option key={label} value={label}>{label}</option>
              ))}
            </select>
          </div>
          <button className="primary-button" type="submit">Додати</button>
        </div>
        {error && <p className="form-error" id="add-item-error" role="alert">{error.message}</p>}
      </form>
    </section>
  )
}
