import React from "react";

const CategoryCard = ({ title, image }) => {
  return (
    <div className="category-card" style={{ backgroundImage: `url(${image})` }}>
      <div className="card-overlay">
        <h3>{title}</h3>
      </div>
    </div>
  );
};

export default CategoryCard;
