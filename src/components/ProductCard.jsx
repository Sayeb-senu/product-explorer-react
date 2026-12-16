import { ArrowUpRight } from 'lucide-react'

const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

export default function ProductCard({ product, index }) {
  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}>
      <div className="product-image-wrap">
        <img className="product-image" src={product.thumbnail || product.images?.[0]} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && <span className="discount">-{Math.round(product.discountPercentage)}%</span>}
        <span className="image-arrow"><ArrowUpRight size={17} /></span>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category?.replaceAll('-', ' ')}</span>
        <h3>{product.title}</h3>
        <div className="product-bottom">
          <strong>{money(product.price)}</strong>
          {product.rating && <span className="rating">★ {product.rating.toFixed(1)}</span>}
        </div>
      </div>
    </article>
  )
}