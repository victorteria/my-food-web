import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.length; // Replace with price sum when adding prices

  return (
    <>
      <Navbar />
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <div>
          {cart.map((item, idx) => (
            <div key={idx}>
              <span>{item.name}</span>
              <button onClick={() => removeFromCart(item.name)}>Remove</button>
            </div>
          ))}
          <p>Total items: {total}</p>
          <Link to="/checkout"><button>Proceed to Checkout</button></Link>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
      <Footer />
    </>
  );
};

export default Cart;