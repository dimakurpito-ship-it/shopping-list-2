export default function FilterButtons() {
  return (
    <div className="filters" role="group" aria-label="Фільтр товарів">
      <button className="filter-button" type="button" aria-pressed="true">Усі</button>
      <button className="filter-button" type="button">Потрібно купити</button>
      <button className="filter-button" type="button">Куплені</button>
    </div>
  )
}
