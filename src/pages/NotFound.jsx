import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const NotFound = () => (
  <>
    <Navbar />
    <div className="success">
      <h2>404 - Page Not Found</h2>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/"><button>Go to Home</button></Link>
    </div>
    <Footer />
  </>
);

export default NotFound;