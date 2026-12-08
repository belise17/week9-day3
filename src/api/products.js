import client from "./client";

export async function fetchProducts({ limit = 12, skip = 0, query = "", category = "", signal } = {}) {
  let endpoint = "/products";

  if (query.trim()) {
    endpoint = `/products/search?q=${encodeURIComponent(query.trim())}`;
  } else if (category) {
    endpoint = `/products/category/${encodeURIComponent(category)}`;
  }

  const { data } = await client.get(endpoint, {
    params: { limit, skip },
    signal
  });
  return data;
}

export async function fetchProduct(id, signal) {
  const { data } = await client.get(`/products/${id}`, { signal });
  return data;
}

export async function fetchCategories(signal) {
  const { data } = await client.get("/products/category-list", { signal });
  return data;
}

export async function fetchProductsByCategory(category, signal) {
  const { data } = await client.get(
    `/products/category/${encodeURIComponent(category)}`,
    { params: { limit: 4 }, signal }
  );
  return data;
}

export async function createProduct(newProduct) {
  const { data } = await client.post("/products/add", newProduct);
  return data;
}
