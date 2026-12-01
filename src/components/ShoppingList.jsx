import ShoppingItem from './ShoppingItem.jsx'

export default function ShoppingList({ items }) {
  return (
    <ul className="shopping-list">
      {items.map((item) => <ShoppingItem key={item.id} item={item} />)}
    </ul>
  )
}
