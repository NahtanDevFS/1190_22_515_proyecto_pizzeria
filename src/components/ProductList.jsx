import React from "react";

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="product-list">
      {products.map((product) => (
        <div key={product.id} className="product-item">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />

          <div className="product-details">
            <h4>{product.name}</h4>
            <p>Q{product.price.toFixed(2)}</p>
          </div>
          <button onClick={() => onAddToCart(product)}>Agregar</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
