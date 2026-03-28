import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const OrderSuccess = () => (
  <>
    <Navbar />
    <div className="success">
      <h2>Thank you for your order!</h2>
      <p>Your food is on the way </p>
      <Link to="/menu"><button>Order More</button></Link>
    </div>
    <Footer />
  </>
);

export default OrderSuccess;
