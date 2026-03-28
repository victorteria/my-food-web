import React from "react";

const meals = [
  { name: "Burger Meal", desc: "Juicy beef burger with fries", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
  { name: "Rice Bowl", desc: "Delicious rice with sauce", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80" },
  { name: "Healthy Salad", desc: "Fresh vegetables and toppings", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" },
  { name: "Pizza", desc: "Cheesy pizza with toppings", img: "https://images.unsplash.com/photo-1548365328-43c2a3a1b36c?auto=format&fit=crop&w=800&q=80" },
  { name: "Pasta", desc: "Creamy pasta with sauce", img: "https://images.unsplash.com/photo-1589308078053-1f33c9dc8f23?auto=format&fit=crop&w=800&q=80" },
  { name: "Sushi", desc: "Fresh sushi rolls", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80" }
];

const PopularMeals = ({ onAdd }) => {
  return (
    <div style={{ padding: "80px 5%", textAlign: "center" }}>
      <h2 style={{ marginBottom: 40, fontSize: "36px" }}>Popular Meals</h2>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 30
      }}>
        {meals.map((meal, i) => (
          <div 
            key={i} 
            style={{
              background: "#111111",
              borderRadius: 15,
              padding: 20,
              width: 250,
              transition: "0.3s",
              cursor: "pointer",
              flex: "1 1 250px",
              maxWidth: 300
            }}
            onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <img src={meal.img} alt={meal.name} style={{ width: "100%", borderRadius: 10, marginBottom: 15 }} />
            <h4 style={{ color: "white", marginBottom: 10 }}>{meal.name}</h4>
            <p style={{ color: "#d1d5db", marginBottom: 15, fontSize: "14px" }}>{meal.desc}</p>
            <button 
              onClick={() => onAdd(meal.name)}
              style={{
                width: "100%",
                padding: "10px",
                border: "none",
                borderRadius: 8,
                background: "#ff6700",
                color: "white",
                cursor: "pointer",
                transition: "0.3s",
                fontSize: "14px"
              }}
              onMouseOver={e => e.currentTarget.style.background = "#e65a00"}
              onMouseOut={e => e.currentTarget.style.background = "#ff6700"}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Responsive CSS */}
      <style>
        {`
          @media (max-width: 1024px) {
            h2 { font-size: 32px !important; }
            p { font-size: 13px !important; }
            button { font-size: 13px !important; }
          }

          @media (max-width: 768px) {
            div[style*="display: flex"] {
              flex-direction: column;
              align-items: center;
            }
            div[style*="width: 250px"] {
              width: 80% !important;
              max-width: 90% !important;
            }
          }

          @media (max-width: 480px) {
            h2 { font-size: 28px !important; }
            p { font-size: 12px !important; }
            button { font-size: 12px !important; padding: 8px !important; }
          }
        `}
      </style>
    </div>
  );
};

export default PopularMeals;