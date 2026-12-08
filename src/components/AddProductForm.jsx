import { useState } from "react";
import { useCreateProduct } from "../features/products/queries";

export default function AddProductForm() {
  const createProduct = useCreateProduct();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    createProduct.mutate({
      title: title.trim(),
      price: Number(price),
      description: "Added from the Week 9 Day 3 workshop.",
      category: "beauty",
      thumbnail: "https://dummyjson.com/image/200x200/ddd/555?text=New+Product"
    });
  }

  function resetForm() {
    setTitle("");
    setPrice("");
    createProduct.reset();
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div><span className="eyebrow">MUTATION DEMO</span><h2>Add a product</h2></div>
        <span className="api-note">DummyJSON demo API</span>
      </div>
      <div className="form-fields">
        <label>Product title
          <input value={title} onChange={(event) => setTitle(event.target.value)} required minLength={2} placeholder="e.g. Rwanda Coffee Set" />
        </label>
        <label>Price (USD)
          <input type="number" value={price} onChange={(event) => setPrice(event.target.value)} required min="0.01" step="0.01" placeholder="25.00" />
        </label>
        <button className="primary-button" type="submit" disabled={createProduct.isPending}>
          {createProduct.isPending ? "Adding…" : "Add product"}
        </button>
      </div>
      {createProduct.isPending && <p className="form-message" role="status">Sending your new product…</p>}
      {createProduct.isError && <p className="form-error" role="alert">The product couldn't be added. Please try again.</p>}
      {createProduct.isSuccess && (
        <div className="form-success" role="status">
          <span>Added “{createProduct.data.title}” (demo only — the API does not permanently save it).</span>
          <button type="button" onClick={resetForm}>Add another</button>
        </div>
      )}
    </form>
  );
}
