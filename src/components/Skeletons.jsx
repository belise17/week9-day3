export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="product-grid" role="status" aria-label="Loading products">
      {Array.from({ length: count }, (_, index) => (
        <div className="skeleton-card" key={index} aria-hidden="true">
          <div className="skeleton skeleton-image" />
          <div className="skeleton-lines">
            <div className="skeleton skeleton-line wide" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line price" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading products…</span>
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="details-layout" role="status" aria-label="Loading product details">
      <div className="skeleton details-skeleton-image" />
      <div className="details-copy">
        <div className="skeleton skeleton-line wide" />
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-paragraph" />
        <span className="sr-only">Loading product details…</span>
      </div>
    </div>
  );
}
