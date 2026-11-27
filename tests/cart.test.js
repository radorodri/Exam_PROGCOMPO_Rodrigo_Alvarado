import test from 'node:test';
import assert from 'node:assert/strict';
import { addProduct, removeOne, cartTotal } from '../src/lib/cart.js';
const keyboard = { id: 'keyboard', name: 'Teclado', price: 39990 };
const mouse = { id: 'mouse', name: 'Mouse', price: 14990 };

test('agregar un producto sin modificar el carrito anterior', () => {
  const original = [];
  const next = addProduct(original, keyboard);
  assert.deepEqual(original, []);
  assert.equal(next[0].quantity, 1);
});
test('incrementar cantidad sin duplicar la fila', () => {
  const first = addProduct([], keyboard);
  const next = addProduct(first, keyboard);
  assert.equal(next.length, 1);
  assert.equal(next[0].quantity, 2);
  assert.equal(first[0].quantity, 1);
});
test('sumar el precio de dos unidades y otro producto', () => {
  const cart = addProduct(addProduct(addProduct([], keyboard), keyboard), mouse);
  assert.equal(cartTotal(cart), 94970);
});
test('quitar una unidad y eliminar fila al llegar a cero', () => {
  const cart = addProduct(addProduct([], keyboard), keyboard);
  assert.equal(removeOne(cart, keyboard.id)[0].quantity, 1);
  assert.deepEqual(removeOne(removeOne(cart, keyboard.id), keyboard.id), []);
});
test('carrito vacío tiene total cero y quitar ID inexistente no altera contenido', () => {
  assert.equal(cartTotal([]), 0);
  const cart = addProduct([], mouse);
  assert.deepEqual(removeOne(cart, 'inexistente'), cart);
});
