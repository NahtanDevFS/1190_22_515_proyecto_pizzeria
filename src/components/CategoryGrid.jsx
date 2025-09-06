import React from "react";

// Importa las imágenes de las categorías
import entradasImg from "../assets/categoria-entradas.jpg";
import pizzasImg from "../assets/categoria-pizzas.png";
import cocteleriaImg from "../assets/categoria-cocteles.jpg";
import cervezasImg from "../assets/categoria-cervezas.jpg";

const categories = [
  { id: "entradas", title: "Entradas", image: entradasImg },
  { id: "pizzas", title: "Pizzas", image: pizzasImg },
  { id: "cocteleria", title: "Coctelería", image: cocteleriaImg },
  { id: "cervezas", title: "Cervezas", image: cervezasImg },
];

// Recibimos la función onSelectCategory como prop
const CategoryGrid = ({ onSelectCategory }) => {
  return (
    <section className="category-grid">
      {categories.map((category) => (
        <div
          key={category.id}
          className="category-card" // Usamos la clase original
          style={{ backgroundImage: `url(${category.image})` }}
          onClick={() => onSelectCategory(category.id)}
        >
          <div className="card-overlay">
            <h3>{category.title}</h3>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CategoryGrid;
