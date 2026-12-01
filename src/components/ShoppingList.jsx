import ShoppingItem from './ShoppingItem.jsx'

export default function ShoppingList({ items, onToggle, onDelete, onQuantityChange }) {
  return (
    <ul className="shopping-list">
      {items.map((item) => (
        <ShoppingItem
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onQuantityChange={onQuantityChange}
        />
      ))}
    </ul>
  )
}
