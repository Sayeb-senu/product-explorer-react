import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, PackageSearch, RotateCcw } from 'lucide-react'
import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import useDebounce from '../hooks/useDebounce'

const API_URL = 'https://dummyjson.com/products?limit=100'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    const controller = new AbortController()
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(API_URL, { signal: controller.signal }),
          fetch('https://dummyjson.com/products/category-list', { signal: controller.signal })
        ])
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('Unable to load products. Please try again.')
        const productData = await productResponse.json()
        const categoryData = await categoryResponse.json()
        setProducts(productData.products || [])
        setCategories(categoryData || [])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong. Please try again.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadProducts()
    return () => controller.abort()
  }, [])

  // useMemo avoids filtering the full product list again unless its inputs change.
  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return products.filter(product => {
      const matchesCategory = category === 'all' || product.category === category
      const matchesSearch = !query || product.title.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [products, category, debouncedSearch])

  return (
    <div id="home" className="app-shell">
      <Navbar search={search} onSearchChange={setSearch} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT</span>
            <h1>Find your next<br /><em>favorite</em> thing.</h1>
            <p>Thoughtfully gathered finds for every part of your life. Explore the collection and make it yours.</p>
            <a href="#products" className="explore-link">Explore collection <ArrowDown size={16} /></a>
          </div>
          <div className="hero-art" aria-label="Featured product collection">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-card art-card-back"><span>OBJECTS<br />OF DESIRE</span><div className="art-sun" /></div>
            <div className="art-card art-card-front"><span className="art-small">CURATED FINDS · VOL. 01</span><div className="art-shape"><div /></div><span className="art-caption">A little something<br />for every day.</span></div>
            <span className="floating-note">GOOD<br />THINGS ↗</span>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line" /><span>DISCOVER</span></div>
        </section>

        <section id="products" className="collection-section">
          <div className="section-heading">
            <div><span className="eyebrow muted">THE COLLECTION</span><h2>Worth a closer look<span>.</span></h2></div>
            <span className="result-count">{loading ? 'Loading collection' : `${filteredProducts.length} ITEMS FOUND`}</span>
          </div>
          <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
          {loading ? (
            <div className="state-panel"><span className="spinner" /><p>Gathering the good stuff...</p></div>
          ) : error ? (
            <div className="state-panel error-panel"><PackageSearch size={30} /><h3>We hit a little snag.</h3><p>{error}</p><button className="retry-btn" onClick={() => window.location.reload()}><RotateCcw size={15} /> Try again</button></div>
          ) : filteredProducts.length === 0 ? (
            <div className="state-panel"><PackageSearch size={30} /><h3>No products found</h3><p>Try another search or choose a different category.</p><button className="retry-btn" onClick={() => { setSearch(''); setCategory('all') }}>Clear filters</button></div>
          ) : (
            <div className="product-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          )}
        </section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#home">goods<span className="brand-dot">.</span></a><span>Good finds. Good days.</span><span>PRODUCT EXPLORER · REACT + VITE</span></footer>
    </div>
  )
}