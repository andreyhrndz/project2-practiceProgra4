import { useEffect, useState } from "react";
import { fetchProductById } from "../services/product.service";
import type { Product } from "../types/product.type";

type UseProductByIdResult = {
  data: Product | null;
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export function useProductById(id: number): UseProductByIdResult {
  // data: producto consultado por id
  // loading: indica solicitud en proceso
  // error: mensaje para mostrar en UI
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Recarga manual del producto actual.
  const refetch = async () => {
    // Inicia ciclo de solicitud.
    setLoading(true);
    setError("");

    try {
      const product = await fetchProductById(id);
      setData(product);
    } catch {
      setError("No se pudo cargar el producto.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Cuando cambia el id, vuelve a consultar ese producto.
    const loadById = async () => {
      // Repetimos el ciclo para mantener el hook simple.
      setLoading(true);
      setError("");

      try {
        const product = await fetchProductById(id);
        setData(product);
      } catch {
        setError("No se pudo cargar el producto.");
      } finally {
        setLoading(false);
      }
    };

    void loadById();
  }, [id]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}
