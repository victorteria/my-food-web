import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const meals = [
  { 
    name: "Burger Meal", 
    desc: "Juicy beef burger with fries", 
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    name: "Rice Bowl", 
    desc: "Delicious rice with sauce", 
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    name: "Healthy Salad", 
    desc: "Fresh vegetables and toppings", 
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    name: "Pizza", 
    desc: "Cheesy pizza with toppings", 
    img: "https://images.unsplash.com/photo-1548365328-43c2a3a1b36c?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    name: "Pasta", 
    desc: "Creamy pasta with sauce", 
    img: "https://images.unsplash.com/photo-1589308078053-1f33c9dc8f23?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    name: "Sushi", 
    desc: "Fresh sushi rolls", 
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80" 
  },
];

const Menu = () => {
  const addItem = (item) => {
    alert(`${item} added to cart`);
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "50px 20px", background: "#0a0a0a", color: "white", minHeight: "100vh" }}>
        <h1 style={{ textAlign: "center", marginBottom: 40 }}>Our Menu</h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 30,
          justifyItems: "center"
        }}>
          {meals.map((meal, index) => (
            <div 
              key={index} 
              style={{ 
                background: "#111111", 
                borderRadius: 15, 
                padding: 20, 
                width: "100%", 
                maxWidth: 300, 
                transition: "0.3s", 
                cursor: "pointer" 
              }}
              onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src={meal.img} 
                alt={meal.name} 
                style={{ width: "100%", borderRadius: 10, marginBottom: 15 }} 
              />
              <h3 style={{ color: "white", marginBottom: 10 }}>{meal.name}</h3>
              <p style={{ color: "#d1d5db", marginBottom: 15 }}>{meal.desc}</p>
              <button 
                onClick={() => addItem(meal.name)}
                style={{ 
                  width: "100%", 
                  padding: "10px", 
                  border: "none", 
                  borderRadius: 8, 
                  background: "#ff6700", 
                  color: "white", 
                  cursor: "pointer", 
                  transition: "0.3s" 
                }}
                onMouseOver={e => e.currentTarget.style.background = "#e65a00"}
                onMouseOut={e => e.currentTarget.style.background = "#ff6700"}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Menu;