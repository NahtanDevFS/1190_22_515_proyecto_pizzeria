import React from "react";

const ShoppingCart = ({ cartItems, onRemoveFromCart, onClearCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="shopping-cart">
      <h3>Carrito de Compras</h3>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <span>
                {item.name} - Q{item.price.toFixed(2)}
              </span>
              <button
                className="remove-btn"
                onClick={() => onRemoveFromCart(index)}
              >
                Quitar
              </button>
            </div>
          ))}
          <div className="cart-total">
            <strong>Total: Q{total.toFixed(2)}</strong>
          </div>
          <button className="clear-btn" onClick={onClearCart}>
            Vaciar Carrito
          </button>
        </>
      )}
    </div>
  );
};

export default ShoppingCart;
