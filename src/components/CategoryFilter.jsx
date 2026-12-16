import { SlidersHorizontal } from 'lucide-react'

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filter-row">
      <div className="filter-label"><SlidersHorizontal size={15} /><span>Browse by</span></div>
      <div className="category-list">
        <button className={selected === 'all' ? 'category-btn selected' : 'category-btn'} onClick={() => onSelect('all')}>All products</button>
        {categories.map(category => (
          <button key={category} className={selected === category ? 'category-btn selected' : 'category-btn'} onClick={() => onSelect(category)}>
            {category.replaceAll('-', ' ')}
          </button>
        ))}
      </div>
    </div>
  )
}