export async function fetchProducts() {
  const response = await fetch("https://localhost:44301/api/Shop/ProductList");
  const data = await response.json();
  console.log("Fetched products:", data);
  return data.listproducts || [];
}