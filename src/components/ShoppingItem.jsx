import { categoryColors } from '../categories.js'

export default function ShoppingItem({ item, onToggle, onDelete, onQuantityChange }) {
  return (
    <li className={item.bought ? 'shopping-item is-bought' : 'shopping-item'}>
      <label className="item-label">
        <input
          className="item-checkbox"
          type="checkbox"
          aria-label={item.name}
          checked={item.bought}
          onChange={() => onToggle(item.id)}
        />
        <span className="item-details">
          <span className="item-name">{item.name}</span>
          <span className="item-category" data-category={categoryColors[item.category]}>
            {item.category}
          </span>
        </span>
      </label>
      <div className="item-actions">
        <div className="quantity-controls">
          <button
            className="quantity-button"
            type="button"
            aria-label={`Зменшити кількість: ${item.name}`}
            disabled={item.quantity <= 1}
            onClick={() => onQuantityChange(item.id, -1)}
          >
            −
          </button>
          <span className="item-quantity">{item.quantity}</span>
          <button
            className="quantity-button"
            type="button"
            aria-label={`Збільшити кількість: ${item.name}`}
            disabled={item.quantity >= 99}
            onClick={() => onQuantityChange(item.id, 1)}
          >
            +
          </button>
        </div>
        <button
          className="delete-button"
          type="button"
          aria-label={`Видалити: ${item.name}`}
          onClick={() => onDelete(item.id)}
        >
          Видалити
        </button>
      </div>
    </li>
  )
}
