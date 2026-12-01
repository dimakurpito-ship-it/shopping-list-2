export default function ShoppingItem({ item }) {
  return (
    <li className="shopping-item">
      <span className="item-name">{item.name}</span>
      <span className="item-category">{item.category}</span>
      <span className="item-quantity">×{item.quantity}</span>
    </li>
  )
}
