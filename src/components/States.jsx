import { AlertTriangle, RefreshCw, Search, WifiOff } from "lucide-react";

export function ErrorState({ error, onRetry }) {
  let message = "We couldn't load the products. Please try again.";
  if (!navigator.onLine) message = "You appear to be offline. Check your connection and retry.";
  else if (error?.response?.status >= 500) message = "Our server had a problem. Please try again shortly.";
  else if (error?.response?.status === 404) message = "We couldn't find that product or category.";

  return (
    <section className="state-panel error-panel" role="alert">
      <AlertTriangle size={32} />
      <h2>Products couldn't load</h2>
      <p>{message}</p>
      <button className="primary-button" onClick={onRetry}><RefreshCw size={16} /> Try again</button>
    </section>
  );
}

export function EmptyState({ query, onClear }) {
  return (
    <section className="state-panel">
      <Search size={32} />
      <h2>No products found</h2>
      <p>No products match “{query}”. Try another search or clear your filters.</p>
      <button className="outline-button" onClick={onClear}>Clear search</button>
    </section>
  );
}

export function OfflineBanner({ online }) {
  if (online) return null;
  return <div className="offline-banner" role="status"><WifiOff size={16} /> You're offline. Cached results may be out of date.</div>;
}

export function RefreshingBadge() {
  return <span className="refresh-badge" role="status"><span className="tiny-spinner" /> Updating results…</span>;
}
