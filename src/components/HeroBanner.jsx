import React from "react";
import bannerImage from "../assets/banner-pizza.jpg"; // Asegúrate de tener esta imagen

const HeroBanner = () => {
  return (
    <div
      className="hero-banner"
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      <div className="hero-text">
        <h2>Jueves -2x1-</h2>
        <h3>En Pizzas</h3>
        <p>Aplica en Pizzas de Especialidad</p>
      </div>
    </div>
  );
};

export default HeroBanner;
