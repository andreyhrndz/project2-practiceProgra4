import { Link } from "@tanstack/react-router";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

function ProductsPage() {
  // Este hook maneja el flujo completo: carga, error y datos.
  const { data, loading, error, refetch } = useProducts();

  return (
    <section>
      <h2>Productos</h2>
      <button type="button" onClick={() => void refetch()}>
        Recargar productos
      </button>

      {/* 1) Mientras consulta, mostramos loader */}
      {loading && <Loader />}
      {/* 2) Si falla, mostramos error */}
      {error && <ErrorMessage message={error} />}

      {/* 3) Si todo sale bien, mostramos la grilla */}
      {!loading && !error && (
        <div className="products-grid">
          {data.map((product) => (
            <article key={product.id} className="product-item">
              <ProductCard product={product} />
              {/* Navega al detalle usando el id de cada producto */}
              <Link to="/products/$id" params={{ id: String(product.id) }}>
                Ver detalle
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductsPage;
