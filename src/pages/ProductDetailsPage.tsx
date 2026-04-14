import { Link, useParams } from "@tanstack/react-router";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { useProductById } from "../hooks/useProductById";

function ProductDetailsPage() {
  // Lee el parametro dinamico de la URL: /products/$id
  const { id } = useParams({ from: "/products/$id" });
  // El servicio espera numero, por eso convertimos el string.
  const productId = Number(id);
  // Hook para traer solo un producto.
  const { data, loading, error, refetch } = useProductById(productId);

  return (
    <section>
      <h2>Detalle del producto</h2>
      <p>ID consultado: {id}</p>
      <button type="button" onClick={() => void refetch()}>
        Recargar detalle
      </button>
      <p>
        <Link to="/products">Volver a productos</Link>
      </p>

      {/* Mismo patron de flujo: loading -> error -> data */}
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && data && <ProductCard product={data} />}
    </section>
  );
}

export default ProductDetailsPage;
