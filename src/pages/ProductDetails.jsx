import { ArrowLeft, Star } from "lucide-react";
import { useProduct, useRelatedProducts } from "../features/products/queries";
import { ProductDetailsSkeleton } from "../components/Skeletons";
import { ErrorState } from "../components/States";
import ProductCard from "../components/ProductCard";

export default function ProductDetails({ id, onBack, onSelectProduct }) {
  const productQuery = useProduct(id);
  const relatedQuery = useRelatedProducts(productQuery.data?.category);

  if (productQuery.isPending) return <main className="page-shell details-page"><button className="back-button" onClick={onBack}><ArrowLeft size={16} /> Back</button><ProductDetailsSkeleton /></main>;
  if (productQuery.isError) return <main className="page-shell details-page"><button className="back-button" onClick={onBack}>← Back</button><ErrorState error={productQuery.error} onRetry={productQuery.refetch} /></main>;

  const product = productQuery.data;
  return (
    <main className="page-shell details-page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={16} /> Back to products</button>
      <section className="details-layout">
        <div className="details-photo"><img src={product.thumbnail} alt={product.title} /></div>
        <div className="details-copy">
          <span className="category-label">{product.category}</span>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <span className="rating"><Star size={16} fill="currentColor" /> {product.rating} / 5</span>
          <strong className="details-price">${Number(product.price).toFixed(2)}</strong>
          <p className="stock-copy">{product.stock} items in stock</p>
        </div>
      </section>

      <section className="related-section">
        <div className="section-heading"><div><span className="eyebrow">DEPENDENT QUERY</span><h2>More from {product.category}</h2></div>
          {relatedQuery.isFetching && <span className="refresh-badge">Loading related…</span>}
        </div>
        {relatedQuery.isPending && <p className="muted">Waiting for product category, then loading related products…</p>}
        {relatedQuery.isError && <p className="form-error" role="alert">Related products could not load.</p>}
        {relatedQuery.data && (
          <div className="product-grid related-grid">
            {relatedQuery.data.products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} onSelect={onSelectProduct} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
