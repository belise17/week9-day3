import { useState } from "react";
import { useOnlineManager } from "./hooks/useOnlineManager";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import { OfflineBanner } from "./components/States";

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const online = useOnlineManager();

  return (
    <>
      <OfflineBanner online={online} />
      <header className="site-header">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); setSelectedProductId(null); }}>
          <span className="brand-mark">Q</span><span>Query<span>Shop</span></span>
        </a>
        <span className="header-note">TANSTACK QUERY WORKSHOP</span>
      </header>
      {selectedProductId ? (
        <ProductDetails id={selectedProductId} onBack={() => setSelectedProductId(null)} onSelectProduct={setSelectedProductId} />
      ) : (
        <ProductsPage onSelectProduct={setSelectedProductId} />
      )}
      <footer className="site-footer"><span>QueryShop · Week 9 Day 3</span><span>Powered by TanStack Query + DummyJSON</span></footer>
    </>
  );
}
