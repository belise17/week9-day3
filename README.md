# QueryShop — Week 9 Day 3

React 19 + Vite + TanStack Query v5 + Axios + DummyJSON.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Features

- QueryClientProvider and React Query Devtools
- Product list query with search/category variables in its query key
- Product details query keyed by product id
- Parallel product and category queries
- Dependent related-products query using `enabled`
- Background refresh indicator and cached data
- Add product mutation with pending/error/success states
- Cache updates with `setQueryData` and `setQueriesData`
- Hierarchical query-key factory and reusable `queryOptions`
- Axios request cancellation through TanStack Query's `signal`

## API

Uses DummyJSON: `https://dummyjson.com`.

DummyJSON simulates product creation. Added products are not permanently stored by
the API; this workshop updates the client-side Query cache to demonstrate mutations.
