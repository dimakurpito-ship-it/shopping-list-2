export default function Summary({ items }) {
  const total = items.length
  const bought = items.filter((item) => item.bought).length

  return (
    <footer className="summary" aria-live="polite">
      <span className="summary-stat"><span>Усього:</span> <strong>{total}</strong></span>
      <span className="summary-separator" aria-hidden="true"> · </span>
      <span className="summary-stat"><span>Куплено:</span> <strong>{bought}</strong></span>
      <span className="summary-separator" aria-hidden="true"> · </span>
      <span className="summary-stat"><span>Залишилось:</span> <strong>{total - bought}</strong></span>
    </footer>
  )
}
