import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => (
  <>
    <Navbar />
    <div className="cart-container">
      <h2>Contact Us</h2>
      <p>Email: support@foodapp.com</p>
      <p>Phone: +234 000 000 0000</p>
      <p>Address: 123 Food Street, Lagos, Nigeria</p>
      <h3>Send us a message</h3>
      <input placeholder="Your Name" />
      <input placeholder="Your Email" />
      <textarea placeholder="Your Message" style={{ width: "100%", padding: "10px", borderRadius: "6px", marginBottom: "10px", border: "none", outline: "none", minHeight: "100px" }} />
      <button>Send Message</button>
    </div>
    <Footer />
  </>
);

export default Contact;