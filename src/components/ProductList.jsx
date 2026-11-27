import { Component } from 'react';
import ProductCard from './ProductCard.jsx';
import Cart from './Cart.jsx';
import { products } from '../data/products.js';
import { addProduct, removeOne } from '../lib/cart.js';

// PADRE: componente de clase para cumplir expresamente el requisito this.setState.
export default class ProductList extends Component {
  state = { cart: [] };

  handleAdd = product => {
    // La forma funcional evita perder actualizaciones cuando se hacen clics rápidos.
    this.setState(previous => ({ cart: addProduct(previous.cart, product) }));
  };

  handleRemove = id => {
    this.setState(previous => ({ cart: removeOne(previous.cart, id) }));
  };

  handleClear = () => {
    // Forma con objeto: no depende del estado anterior.
    this.setState({ cart: [] });
  };

  render() {
    return (
      <section id="catalogo" aria-labelledby="catalog-title" className="section-block">
        <p className="eyebrow">Ejercicio 1 · Componentes y estado</p>
        <h2 id="catalog-title" className="h3">Catálogo de productos</h2>
        <p className="text-secondary">Selecciona los artículos que quieras agregar al carrito de demostración.</p>
        <div className="row g-3">
          {/* map transforma cada objeto del catálogo en un componente hijo. */}
          {products.map(product => (
            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
              <ProductCard product={product} onAdd={this.handleAdd} />
            </div>
          ))}
        </div>
        <Cart items={this.state.cart} onRemove={this.handleRemove} onClear={this.handleClear} />
      </section>
    );
  }
}
