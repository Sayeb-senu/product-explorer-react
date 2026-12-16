import { Search, ShoppingBag, X } from 'lucide-react'

export default function Navbar({ search, onSearchChange }) {
  return (
    <header className="navbar">
      <a className="brand" href="#" aria-label="Goods home">
        <span className="brand-icon"><ShoppingBag size={19} /></span>
        <span>goods<span className="brand-dot">.</span></span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        <a className="active" href="#home">Home</a>
        <a href="#products">Products</a>
      </nav>
      <label className="nav-search">
        <Search size={17} />
        <input value={search} onChange={e => onSearchChange(e.target.value)} placeholder="Search products..." aria-label="Search products" />
        {search && <button type="button" className="clear-search" onClick={() => onSearchChange('')} aria-label="Clear search"><X size={15} /></button>}
        <kbd>⌘ K</kbd>
      </label>
    </header>
  )
}