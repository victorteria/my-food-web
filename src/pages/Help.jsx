import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Help = () => (
  <>
    <Navbar />
    <div className="cart-container">
      <h2>Help Center</h2>
      <p>Welcome to our Help Center. Here are some frequently asked questions:</p>

      <h3>How do I place an order?</h3>
      <p>Go to the Menu, select your meals, add them to the cart, and proceed to checkout.</p>

      <h3>What payment methods are accepted?</h3>
      <p>We accept card payments and cash on delivery.</p>

      <h3>How long does delivery take?</h3>
      <p>Delivery is typically 20-45 minutes depending on your location.</p>
    </div>
    <Footer />
  </>
);

export default Help;