import React from "react";
import Button from "../../Button";
export default function ProductCard({ title, description, price, imageSrc }) {
  return (
    <div className="product-container">
      <img className="product-image" src={imageSrc} alt="image" />
      <div className="produt-text">
        <h2 className="product-title"> {title}</h2>
        <p className="product-desc">{description}</p>
        <div className="product-footer-card">
          <p className="product-price">{price.toLocaleString()}$</p>
          <Button>Add to card</Button>
        </div>
      </div>
    </div>
  );
}
