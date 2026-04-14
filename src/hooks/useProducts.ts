import { useEffect, useState } from "react";
import { fetchProducts } from "../services/product.service";
import type { Product } from "../types/product.type";

type UseProductsResult = {
  data: Product[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export function useProducts(): UseProductsResult {
  // data: lista de productos
  // loading: indica solicitud en proceso
  // error: mensaje para mostrar en UI
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Esta funcion se puede llamar desde la pagina para recargar la lista.
  const refetch = async () => {
    // Inicia ciclo de solicitud.
    setLoading(true);
    setError("");

    try {
      const products = await fetchProducts();
      setData(products);
    } catch {
      setError("No se pudieron cargar los productos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Primera carga al montar el componente.
    const loadOnMount = async () => {
      // Repetimos el ciclo para no depender de useCallback.
      setLoading(true);
      setError("");

      try {
        const products = await fetchProducts();
        setData(products);
      } catch {
        setError("No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    void loadOnMount();
  }, []);

  return {
    data,
    loading,
    error,
    refetch,
  };
}
