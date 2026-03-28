import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const handleSubmit = () => {
    if (!name || !address) alert("Fill all fields");
    else {
      alert("Order placed successfully!");
      clearCart();
      navigate("/order-success");
    }
  };

  return (
    <>
      <Navbar />
      <h2>Checkout</h2>
      <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
      <button onClick={handleSubmit}>Place Order</button>
      <Footer />
    </>
  );
};

export default Checkout;