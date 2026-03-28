import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Orders", path: "/orders" },
    { name: "Profile", path: "/profile" },
    { name: "Contact", path: "/contact" },
    { name: "Help", path: "/help" },
  ];

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 5%",
      background: "#0a0a0a",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      flexWrap: "wrap"
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", color: "white" }}>
        <h2 style={{ margin: 0, fontSize: 24 }}>FoodApp</h2>
      </Link>

      {/* Hamburger for mobile */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: "none",
          flexDirection: "column",
          cursor: "pointer",
          gap: 4
        }}
        className="hamburger"
      >
        <span style={{ width: 25, height: 3, background: "white", borderRadius: 2 }}></span>
        <span style={{ width: 25, height: 3, background: "white", borderRadius: 2 }}></span>
        <span style={{ width: 25, height: 3, background: "white", borderRadius: 2 }}></span>
      </div>

      {/* Navigation Items */}
      <div style={{
        display: "flex",
        gap: "15px",
        alignItems: "center",
        flexWrap: "wrap",
        flexDirection: isOpen ? "column" : "row",
        width: isOpen ? "100%" : "auto",
        marginTop: isOpen ? 20 : 0
      }}
      className="nav-links"
      >
        {navItems.map((item, i) => (
          <Link key={i} to={item.path} style={{ textDecoration: "none", width: isOpen ? "100%" : "auto" }}>
            <p style={{
              margin: 0,
              cursor: "pointer",
              transition: "0.3s",
              color: "white",
              padding: isOpen ? "10px 0" : 0,
              textAlign: isOpen ? "center" : "left"
            }}
              onMouseOver={e => e.currentTarget.style.color = "#ff6700"}
              onMouseOut={e => e.currentTarget.style.color = "white"}
            >
              {item.name}
            </p>
          </Link>
        ))}

        <Link to="/login" style={{ width: isOpen ? "100%" : "auto", textAlign: isOpen ? "center" : "left" }}>
          <button style={{
            padding: "8px 18px",
            background: "transparent",
            border: "1px solid #d1d5db",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: isOpen ? 10 : 0,
            transition: "0.3s",
            width: isOpen ? "60%" : "auto"
          }}
            onMouseOver={e => e.currentTarget.style.background = "#1a1a1a"}
            onMouseOut={e => e.currentTarget.style.background = "transparent"}
          >
            Sign In
          </button>
        </Link>

        <Link to="/menu" style={{ width: isOpen ? "100%" : "auto", textAlign: isOpen ? "center" : "left" }}>
          <button style={{
            padding: "8px 18px",
            background: "#ff6700",
            border: "none",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: isOpen ? 10 : 0,
            transition: "0.3s",
            width: isOpen ? "60%" : "auto"
          }}
            onMouseOver={e => e.currentTarget.style.background = "#e65a00"}
            onMouseOut={e => e.currentTarget.style.background = "#ff6700"}
          >
            Browse
          </button>
        </Link>
      </div>

      {/* Mobile CSS */}
      <style>{`
        @media (max-width: 768px) {
          .hamburger {
            display: flex !important;
          }
          .nav-links {
            display: ${isOpen ? "flex" : "none"} !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;