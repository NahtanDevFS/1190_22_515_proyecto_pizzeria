// En src/components/Header.jsx
import React from "react";
import { FaShoppingCart, FaPizzaSlice } from "react-icons/fa";

// Recibimos onCartClick
const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="header">
      <button className="menu-btn">
        <FaPizzaSlice />
      </button>
      <h1 className="app-title">Pizzería Jonathan</h1>
      {/* Hacemos el div clickeable */}
      <div
        className="cart-icon"
        onClick={onCartClick}
        style={{ cursor: "pointer" }}
      >
        <FaShoppingCart />
        {cartItemCount > 0 && (
          <span className="cart-badge">{cartItemCount}</span>
        )}
      </div>
    </header>
  );
};

export default Header;
