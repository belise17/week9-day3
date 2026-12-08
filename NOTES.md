# Week 9 Day 3 — Workshop Notes

## Before migration
The Day 2 version managed remote product data with local component state and effects.
This version moves server data to TanStack Query. UI-only state (search text, selected
category, cart count, selected product) remains in React state.

## Query state reference
- `status`: pending, error, success — whether query data is available.
- `fetchStatus`: fetching, paused, idle — whether a request is currently running.
- `isPending`: no successful data is available yet.
- `isFetching`: any request is running, including background refetches.
- `isError`: query failed.
- `data` / `error`: successful result / failure information.

## Query keys used
- `["products", "list", filters]`
- `["products", "detail", id]`
- `["products", "related", category]`
- `["categories", "list"]`

Every input that changes the query result is included in its key.

## Classwork checklist
- [ ] QueryClient and QueryClientProvider configured once in `src/main.jsx`
- [ ] React Query Devtools installed and opened
- [ ] Product list uses `useQuery` through `useProducts`
- [ ] Product details query includes product id
- [ ] Category filter is part of list query key
- [ ] Related products use a dependent query with `enabled`
- [ ] Categories and product list load as parallel queries
- [ ] Add product uses `useMutation`
- [ ] Cache updated with `setQueryData` / `setQueriesData`
- [ ] Product list queries invalidated after mutation
- [ ] Custom hooks and query-key factory centralised in `src/features/products/queries.js`

## Mutation API note
DummyJSON's add endpoint returns a simulated created product; it does not permanently
save the item on the server. The demo updates the local Query cache so the item is
visible during the current app session.

## Before vs after code count
Fill in after comparing your own Day 2 project with this version:
- Day 2 fetching-related lines: ______
- Day 3 fetching-related lines: ______
- What became simpler? _______________________________

## Test the workshop
1. Open Devtools using the flower icon at the bottom of the page.
2. Select a product, go back, and select it again. Inspect its query cache.
3. Change category, then switch back to a previous category.
4. Search for a product name and observe the query key change.
5. Open product details and inspect the dependent related-products query.
6. Add a product and inspect the mutation plus updated cache.
7. Remember: DummyJSON does not persist created products on its server.
