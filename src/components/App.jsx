import { useState } from 'react'
import AddItemForm from './AddItemForm.jsx'
import FilterButtons from './FilterButtons.jsx'
import Header from './Header.jsx'
import ShoppingList from './ShoppingList.jsx'
import Summary from './Summary.jsx'

const sampleItems = [
  { id: 1, name: 'Молоко', quantity: 2, category: 'Молочне', bought: false },
  { id: 2, name: 'Хліб', quantity: 1, category: 'Хліб і випічка', bought: true },
  { id: 3, name: 'Яблука', quantity: 6, category: 'Овочі і фрукти', bought: false },
]

export default function App() {
  const [items, setItems] = useState(sampleItems)
  const [filter, setFilter] = useState('all')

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
