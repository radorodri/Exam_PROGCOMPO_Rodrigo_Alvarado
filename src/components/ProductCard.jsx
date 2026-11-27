import { formatCLP } from '../lib/cart.js';

// HIJO: recibe el producto y el callback mediante props.
export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card product-card h-100 shadow-sm">
      <img className="card-img-top product-image" src={product.image} alt={product.name} />
      <div className="card-body d-flex flex-column">
        <h3 className="h5">{product.name}</h3>
        <p className="text-secondary small">{product.description}</p>
        <p className="fw-bold fs-5 mt-auto mb-2">{formatCLP(product.price)}</p>
        {/* Al hacer clic, el hijo ejecuta el callback definido por su padre. */}
        <button type="button" className="btn btn-primary w-100" onClick={() => onAdd(product)}>
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
