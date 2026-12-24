import React from "react";
import { useState } from "react";

const ShoppingCart = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  return (
    <div>
      <h1>{product.name}</h1>
      <h2>price:{product.price}</h2>
      <h3>Total price:${product.price * quantity}</h3>
      <p>Quantity:{quantity}</p>
      <button
        onClick={() => {
          setQuantity(quantity + 1);
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          setQuantity((prev) => {
            if (prev > 1) {
              return prev - 1;
            }
            return prev;
          });
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          setShowSuccessMessage(true);
        }}
      >
        Add to Cart
      </button>
      {showSuccessMessage && <p>Added to cart!</p>}
      {quantity >= 5 && <p>Bulk order available!</p>}
    </div>
  );
};

export default ShoppingCart;
