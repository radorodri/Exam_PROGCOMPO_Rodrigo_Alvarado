// Funciones puras: devuelven un nuevo arreglo sin modificar el state anterior.
export function addProduct(cart, product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) return cart.map(item => item.id === product.id
    ? { ...item, quantity: item.quantity + 1 } : item);
  return [...cart, { ...product, quantity: 1 }];
}

export function removeOne(cart, id) {
  return cart.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
    .filter(item => item.quantity > 0);
}

export function cartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export const formatCLP = value => new Intl.NumberFormat('es-CL', {
  style: 'currency', currency: 'CLP', maximumFractionDigits: 0,
}).format(value);
