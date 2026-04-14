import type { Product } from "../types/product.type";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    // Tarjeta reutilizable para lista y detalle.
    <article>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      {/* toFixed(2) asegura formato tipo 10.00 */}
      <strong>${product.price.toFixed(2)}</strong>
    </article>
  );
}

export default ProductCard;
