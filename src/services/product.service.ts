import type { Product } from "../types/product.type";

const API_BASE_URL = "https://dummyjson.com";
const PRODUCTS_ENDPOINT = `${API_BASE_URL}/products`;

type ProductsApiResponse = {
  products: Product[];
};

export async function fetchProducts(): Promise<Product[]> {
  // Consulta el endpoint de listado.
  const response = await fetch(PRODUCTS_ENDPOINT);

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  // dummyjson devuelve { products: [...] }.
  const data = (await response.json()) as ProductsApiResponse;
  return data.products;
}

export async function fetchProductById(id: number): Promise<Product> {
  // Consulta un producto puntual por id.
  const response = await fetch(`${PRODUCTS_ENDPOINT}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product details.");
  }

  // En este endpoint la respuesta ya es el producto directo.
  const data = (await response.json()) as Product;
  return data;
}

export { API_BASE_URL, PRODUCTS_ENDPOINT };
