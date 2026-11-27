import { cartTotal, formatCLP } from '../lib/cart.js';

// Componente de presentación: no modifica directamente el carrito.
export default function Cart({ items, onRemove, onClear }) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <section className="card shadow-sm mt-4" aria-labelledby="cart-title">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
          <h3 id="cart-title" className="h5 mb-0">Carrito de compras ({count})</h3>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onClear} disabled={!items.length}>Vaciar carrito</button>
        </div>
        {items.length === 0 ? <p className="text-secondary mb-2">Tu carrito está vacío.</p> : (
          <ul className="list-group list-group-flush">
            {items.map(item => (
              <li key={item.id} className="list-group-item px-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
                <span>{item.name} × {item.quantity}</span>
                <div className="d-flex align-items-center gap-2">
                  <span className="fw-semibold">{formatCLP(item.price * item.quantity)}</span>
                  <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Quitar una unidad de ${item.name}`} onClick={() => onRemove(item.id)}>Quitar 1</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="border-top pt-3 text-end fw-bold fs-5" aria-live="polite">Total: {formatCLP(cartTotal(items))}</div>
      </div>
    </section>
  );
}
