import React, { Component } from 'react';
import './ProductItem.css';

class ProductItem extends Component {
  // Método para manejar click del botón (comunicación hijo -> padre)
  handleAddClick = () => {
    // Llamar al callback recibido por props
    this.props.onAddToCart(this.props.product);
  };

  render() {
    const { product } = this.props;

    return (
      <div className="product-item">
        <div className="product-icon">{product.image}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button 
          className="add-to-cart-btn"
          onClick={this.handleAddClick}
        >
          Agregar al Carrito
        </button>
      </div>
    );
  }
}

export default ProductItem;
