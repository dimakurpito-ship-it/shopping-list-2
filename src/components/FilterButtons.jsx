const filters = [
  { value: 'all', label: 'Усі' },
  { value: 'active', label: 'Потрібно купити' },
  { value: 'bought', label: 'Куплені' },
]

export default function FilterButtons({ filter, onFilterChange }) {
  return (
    <div className="filters" role="group" aria-label="Фільтр товарів">
      {filters.map(({ value, label }) => (
        <button
          className="filter-button"
          key={value}
          type="button"
          aria-pressed={filter === value}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
