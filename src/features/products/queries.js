import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient
} from "@tanstack/react-query";
import * as api from "../../api/products";

// Hierarchical keys make it easy to invalidate a whole group or one query.
export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (filters) => [...productKeys.lists(), filters],
  details: () => [...productKeys.all, "detail"],
  detail: (id) => [...productKeys.details(), id],
  related: (category) => [...productKeys.all, "related", category]
};

export const categoryKeys = {
  all: ["categories"],
  list: () => [...categoryKeys.all, "list"]
};

export const productQueries = {
  list: (filters) =>
    queryOptions({
      queryKey: productKeys.list(filters),
      queryFn: ({ signal }) => api.fetchProducts({ ...filters, signal })
    }),
  detail: (id) =>
    queryOptions({
      queryKey: productKeys.detail(id),
      queryFn: ({ signal }) => api.fetchProduct(id, signal)
    }),
  related: (category) =>
    queryOptions({
      queryKey: productKeys.related(category),
      queryFn: ({ signal }) => api.fetchProductsByCategory(category, signal)
    }),
  categories: () =>
    queryOptions({
      queryKey: categoryKeys.list(),
      queryFn: ({ signal }) => api.fetchCategories(signal),
      staleTime: 60 * 60 * 1000
    })
};

export function useProducts(filters) {
  return useQuery(productQueries.list(filters));
}

export function useProduct(id) {
  return useQuery({
    ...productQueries.detail(id),
    enabled: id != null && id !== ""
  });
}

export function useCategories() {
  return useQuery(productQueries.categories());
}

export function useRelatedProducts(category) {
  return useQuery({
    ...productQueries.related(category),
    enabled: Boolean(category)
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.createProduct,
    onSuccess: (createdProduct) => {
      // DummyJSON simulates creation but does not persist it on the server.
      // Put the returned item in the detail cache and the visible list cache.
      queryClient.setQueryData(productKeys.detail(createdProduct.id), createdProduct);
      queryClient.setQueriesData(
        { queryKey: productKeys.lists() },
        (oldData) => {
          if (!oldData?.products) return oldData;
          return {
            ...oldData,
            products: [createdProduct, ...oldData.products],
            total: oldData.total + 1
          };
        }
      );
      // Mark list queries stale so a real API can refresh authoritative data.
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    }
  });
}
