import React from "react";
import "./ProductCard.css";

interface Props {
  name: string;
  price: number;
  image: string;
  isAdded: boolean;
  onToggle: () => void;
}

const ProductCard: React.FC<Props> = ({
  name,
  price,
  image,
  isAdded,
  onToggle,
}) => {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h3>{name}</h3>
      <p>Rp {price}</p>

      <button
        onClick={onToggle}
        className={isAdded ? "btn added" : "btn"}
      >
        {isAdded ? "Added ✅" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;