import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => (
  <>
    <Navbar />
    <div className="cart-container">
      <h2>About Us</h2>
      <p>
        Welcome to <strong>FoodApp</strong>, your go-to platform for fast, fresh, and affordable meals. 
        Our mission is to bring top-quality meals from trusted kitchens straight to your doorstep.
      </p>
      <h3>Our Vision</h3>
      <p>To make food delivery seamless, convenient, and enjoyable for everyone.</p>
      <h3>Our Values</h3>
      <ul style={{ marginLeft: "20px", color: "#d1d5db" }}>
        <li>Freshness and Quality</li>
        <li>Fast and Reliable Delivery</li>
        <li>Customer Satisfaction</li>
        <li>Affordable Prices</li>
      </ul>
    </div>
    <Footer />
  </>
);

export default About;