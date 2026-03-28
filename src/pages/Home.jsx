import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";

const meals = [
  { name: "Burger Meal", desc: "Juicy beef burger with fries", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
  { name: "Rice Bowl", desc: "Delicious rice with sauce", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80" },
  { name: "Healthy Salad", desc: "Fresh vegetables and toppings", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" },
  { name: "Pizza", desc: "Cheesy pizza with toppings", img: "https://images.unsplash.com/photo-1548365328-43c2a3a1b36c?auto=format&fit=crop&w=800&q=80" },
  { name: "Pasta", desc: "Creamy pasta with sauce", img: "https://images.unsplash.com/photo-1589308078053-1f33c9dc8f23?auto=format&fit=crop&w=800&q=80" },
  { name: "Sushi", desc: "Fresh sushi rolls", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80" },
];

const Home = () => {
  const navigate = useNavigate();

  const handleBrowse = () => {
    navigate("/menu");
  };

  return (
    <>
      <Navbar />
      <Hero onBrowse={handleBrowse} />

      {/* Popular Meals Section */}
      <div style={{ padding: "80px 20px", background: "#0a0a0a", color: "white" }}>
        <h2 style={{ textAlign: "center", marginBottom: 40 }}>Popular Meals</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 30 }}>
          {meals.map((meal, i) => (
            <div key={i} style={{ background: "#111111", borderRadius: 15, padding: 20, cursor: "pointer", transition: "0.3s" }}
                 onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
                 onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <img src={meal.img} alt={meal.name} style={{ width: "100%", borderRadius: 10, marginBottom: 15 }} />
              <h4 style={{ color: "white" }}>{meal.name}</h4>
              <p style={{ color: "#d1d5db" }}>{meal.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;