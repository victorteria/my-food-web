import React from "react";

const Features = () => {
  const items = [
    { title: "Fast Delivery", desc: "Get your meals delivered quickly without delays." },
    { title: "Quality Meals", desc: "Carefully prepared meals from trusted vendors." },
    { title: "Affordable Prices", desc: "Enjoy great food without spending too much." }
  ];

  return (
    <div style={{ display: "flex", justifyContent: "space-around", padding: "60px 5%", background: "#111111", flexWrap: "wrap", gap: 20 }}>
      {items.map((item, i) => (
        <div 
          key={i} 
          style={{ maxWidth: 250, textAlign: "center", transition: "0.3s" }}
          onMouseOver={e => e.currentTarget.style.transform = "translateY(-10px)"}
          onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
        >
          <h3 style={{ color: "white" }}>{item.title}</h3>
          <p style={{ color: "#d1d5db" }}>{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Features;