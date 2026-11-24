import formatPrice from '../utils/formatPrice';

function ProductCard({ product, onViewDetails }) {
  return (
    <article className="product-card">
      <img src={product.imagen} alt={product.nombre} />

      <h3>{product.nombre}</h3>

      <p>{formatPrice(product.precio)}</p>

      <span>{product.categoria}</span>

      <button onClick={() => onViewDetails(product)}>Ver detalles</button>
    </article>
  );
}

export default ProductCard;
