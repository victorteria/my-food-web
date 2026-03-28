import React from "react";
import { useCart } from "../context/CartContext";

const MealCard = ({ meal }) => {
  const { addToCart } = useCart();
  return (
    <div style={{ background: "#111111", borderRadius: "15px", padding: "20px", width: 250, transition: "0.3s" }}>
      <img src={meal.img} style={{ width: "100%", borderRadius: "10px" }} />
      <h4 style={{ color: "white" }}>{meal.name}</h4>
      <p style={{ color: "#d1d5db" }}>{meal.desc}</p>
      <button 
        onClick={() => addToCart(meal)} 
        style={{ padding: "10px", width: "100%", background: "#ff6700", border: "none", borderRadius: "8px", cursor: "pointer" }}
      >Add</button>
    </div>
  );
};

export default MealCard;