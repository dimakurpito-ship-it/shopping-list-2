import { useEffect, useState } from 'react'
import AddItemForm from './AddItemForm.jsx'
import FilterButtons from './FilterButtons.jsx'
import Header from './Header.jsx'
import ShoppingList from './ShoppingList.jsx'
import Summary from './Summary.jsx'
import '../App.css'

const storageKey = 'shopping-list-2.items'

function readItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function App() {
  const [items, setItems] = useState(readItems)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items))
    } catch (error) {
      console.warn('Не вдалося зберегти список покупок.', error)
    }
  }, [items])

  const visibleItems = items.filter((item) => {
    if (filter === 'active') return !item.bought
    if (filter === 'bought') return item.bought
    return true
  })

  function addItem(values) {
    const item = { id: crypto.randomUUID(), ...values, bought: false }
    setItems((currentItems) => [...currentItems, item])
    if (filter === 'bought') setFilter('all')
  }

  function toggleItem(id) {
    setItems((currentItems) =>
      currentItems.map((item) => item.id === id ? { ...item, bought: !item.bought } : item),
    )
  }

  function deleteItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }

  return (
    <main className="app-shell">
      <Header title="Список покупок 2.0" />
      <AddItemForm onAdd={addItem} />
      <section className="panel list-panel" aria-labelledby="shopping-list-title">
        <div className="list-header">
          <h2 className="panel-title" id="shopping-list-title">Товари</h2>
        </div>
        <FilterButtons filter={filter} onFilterChange={setFilter} />
        {visibleItems.length > 0 ? (
          <ShoppingList items={visibleItems} onToggle={toggleItem} onDelete={deleteItem} />
        ) : (
          <p className="empty-state">
            {items.length === 0
              ? 'Список порожній — додай перший товар'
              : filter === 'bought'
                ? 'Куплених товарів поки немає'
                : 'Усі товари вже куплені'}
          </p>
        )}
        <Summary items={items} />
      </section>
    </main>
  )
}
