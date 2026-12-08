import { Star } from "lucide-react";

export default function ProductCard({ product, onSelect }) {
  return (
    <button className="product-card" onClick={() => onSelect(product.id)}>
      <div className="product-image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && (
          <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className="product-info">
        <span className="category-label">{product.category}</span>
        <h3>{product.title}</h3>
        <div className="product-meta">
          <strong>${Number(product.price).toFixed(2)}</strong>
          <span className="rating"><Star size={14} fill="currentColor" /> {product.rating}</span>
        </div>
      </div>
    </button>
  );
}
