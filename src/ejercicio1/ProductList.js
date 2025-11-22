import React, { Component } from 'react';
import ProductItem from './ProductItem';
import './ProductList.css';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: 'Laptop HP', price: 899.99, image: '💻' },
        { id: 2, name: 'Mouse Logitech', price: 29.99, image: '🖱️' },
        { id: 3, name: 'Teclado Mecánico', price: 79.99, image: '⌨️' },
        { id: 4, name: 'Monitor Samsung 24"', price: 199.99, image: '🖥️' },
        { id: 5, name: 'Auriculares Sony', price: 149.99, image: '🎧' },
        { id: 6, name: 'Webcam Logitech', price: 69.99, image: '📷' }
      ],
      cart: [],
      total: 0
    };
  }

  // Callback para agregar producto al carrito
  addToCart = (product) => {
    this.setState(prevState => {
      const existingItem = prevState.cart.find(item => item.id === product.id);
      let newCart;
      
      if (existingItem) {
        // Si el producto ya existe, aumentar cantidad
        newCart = prevState.cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Si es nuevo, agregarlo con cantidad 1
        newCart = [...prevState.cart, { ...product, quantity: 1 }];
      }

      // Calcular nuevo total
      const newTotal = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return {
        cart: newCart,
        total: newTotal
      };
    });
  };

  // Callback para remover producto del carrito
  removeFromCart = (productId) => {
    this.setState(prevState => {
      const newCart = prevState.cart.filter(item => item.id !== productId);
      const newTotal = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return {
        cart: newCart,
        total: newTotal
      };
    });
  };

  render() {
    const { products, cart, total } = this.state;

    return (
      <div className="product-list-container">
        <h1>🛒 Ejercicio 1: Carrito de Compras</h1>
        
        <div className="content-wrapper">
          {/* Lista de Productos */}
          <div className="products-section">
            <h2>Productos Disponibles</h2>
            <div className="products-grid">
              {products.map(product => (
                <ProductItem
                  key={product.id}
                  product={product}
                  onAddToCart={this.addToCart}
                />
              ))}
            </div>
          </div>

          {/* Carrito de Compras */}
          <div className="cart-section">
            <h2>Mi Carrito</h2>
            {cart.length === 0 ? (
              <p className="empty-cart">El carrito está vacío</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <span className="cart-item-icon">{item.image}</span>
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-details">
                          ${item.price.toFixed(2)} x {item.quantity}
                        </span>
                      </div>
                      <span className="cart-item-subtotal">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        className="remove-btn"
                        onClick={() => this.removeFromCart(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <strong>Total: ${total.toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="demo-info">
          <h3>📋 Conceptos Implementados:</h3>
          <ul>
            <li>✅ Componente Padre (ProductList) con lista de productos</li>
            <li>✅ Componente Hijo (ProductItem) que renderiza producto y botón</li>
            <li>✅ Uso de map() para listar productos</li>
            <li>✅ Props para pasar datos de padre a hijo</li>
            <li>✅ Callbacks para comunicación hijo-padre</li>
            <li>✅ State management con this.setState()</li>
          </ul>
        </div>
      </div>
    );
  }
}

export default ProductList;
