import { useState } from "react";
import { Search, RefreshCw, ShoppingCart, Wifi } from "lucide-react";
import { useProducts, useCategories } from "../features/products/queries";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Skeletons";
import { EmptyState, ErrorState, RefreshingBadge } from "../components/States";
import AddProductForm from "../components/AddProductForm";

export default function ProductsPage({ onSelectProduct }) {
  const [searchInput, setSearchInput] = useState("");
  const [category, setCategory] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const debouncedSearch = useDebouncedValue(searchInput, 350);

  const filters = { limit: 12, skip: 0, query: debouncedSearch, category };
  const productsQuery = useProducts(filters);
  const categoriesQuery = useCategories();

  const products = productsQuery.data?.products ?? [];
  const categories = categoriesQuery.data ?? [];

  function clearFilters() {
    setSearchInput("");
    setCategory("");
  }

  return (
    <main className="page-shell">
      <section className="hero">
        <div><span className="eyebrow">WEEK 09 · DAY 03</span><h1>Server data, handled smarter.</h1><p>Explore caching, queries, dependent data and mutations with TanStack Query.</p></div>
        <div className="cart-pill"><ShoppingCart size={18} /> {cartCount} items</div>
      </section>

      <section className="toolbar">
        <label className="search-box"><Search size={18} /><input type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search products…" aria-label="Search products" /></label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <button className="icon-button" onClick={() => productsQuery.refetch()} aria-label="Refresh products"><RefreshCw size={17} /></button>
      </section>

      <div className="section-heading">
        <div><span className="eyebrow">PRODUCT QUERY</span><h2>Explore products</h2></div>
        {productsQuery.isFetching && productsQuery.data && <RefreshingBadge />}
        <span className="result-count">{productsQuery.data?.total ?? "—"} products</span>
      </div>

      {productsQuery.isPending && <ProductGridSkeleton />}
      {productsQuery.isError && <ErrorState error={productsQuery.error} onRetry={productsQuery.refetch} />}
      {productsQuery.isSuccess && products.length === 0 && <EmptyState query={debouncedSearch || category} onClear={clearFilters} />}

      {productsQuery.data && products.length > 0 && (
        <section className="results-region" aria-busy={productsQuery.isFetching}>
          <div className={`product-grid ${productsQuery.isFetching ? "is-refreshing" : ""}`}>
            {products.map((product) => (
              <div className="product-wrapper" key={product.id}>
                <ProductCard product={product} onSelect={onSelectProduct} />
                <button className="add-cart-button" onClick={() => setCartCount((count) => count + 1)}>+ Add to cart</button>
              </div>
            ))}
          </div>
        </section>
      )}

      <AddProductForm />

      <section className="concept-strip">
        <div><Wifi size={20} /><strong>Cached server state</strong><span>Data is shared by query key and can be reused.</span></div>
        <div><RefreshCw size={20} /><strong>Background refresh</strong><span>Old data can stay visible while updating.</span></div>
        <div><Search size={20} /><strong>Query variables</strong><span>Search and category are part of the cache key.</span></div>
      </section>
    </main>
  );
}
