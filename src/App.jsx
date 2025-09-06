import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CategoryGrid from "./components/CategoryGrid";
import ProductList from "./components/ProductList";
import ShoppingCart from "./components/ShoppingCart";
import { menu } from "./data";
import "./index.css";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem("shoppingCart");
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      return [];
    }
  });

  const [currentView, setCurrentView] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
  }, [cart]);

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentView("category");
  };

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert(`${product.name} ha sido agregado al carrito!`);
  };

  const removeFromCart = (itemIndex) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== itemIndex));
  };

  const clearCart = () => {
    setCart([]);
  };

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case "category":
        return (
          // 1. Contenedor para la modal
          <div className="modal-overlay">
            {/* 2. Contenedor del contenido */}
            <div className="modal-content">
              <button className="back-btn" onClick={() => navigateTo("home")}>
                &times; {/* Cambiamos la flecha por una 'X' de cerrar */}
              </button>
              <h2>
                {selectedCategory.charAt(0).toUpperCase() +
                  selectedCategory.slice(1)}
              </h2>
              <ProductList
                products={menu[selectedCategory]}
                onAddToCart={addToCart}
              />
            </div>
          </div>
        );
      case "cart":
        return (
          // Hacemos lo mismo para el carrito para mantener consistencia
          <div className="modal-overlay">
            <div className="modal-content">
              <button className="back-btn" onClick={() => navigateTo("home")}>
                &times;
              </button>
              <ShoppingCart
                cartItems={cart}
                onRemoveFromCart={removeFromCart}
                onClearCart={clearCart}
              />
            </div>
          </div>
        );
      case "home":
      default:
        return (
          <>
            <HeroBanner />
            <CategoryGrid onSelectCategory={handleSelectCategory} />
          </>
        );
    }
  };

  return (
    <div className="app-container">
      {/* Pasamos la función para navegar a la vista del carrito */}
      <Header
        cartItemCount={cart.length}
        onCartClick={() => navigateTo("cart")}
      />
      <main>{renderContent()}</main>
    </div>
  );
}

export default App;
