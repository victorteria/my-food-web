import React from "react";

const Footer = () => {
  const subscribe = () => {
    const email = document.getElementById("email")?.value.trim();
    if (!email) alert("Please enter your email");
    else {
      alert(`Subscribed with ${email}`);
      document.getElementById("email").value = "";
    }
  };

  const hoverStyle = (e) => {
    e.currentTarget.style.color = "#ff6700";
    e.currentTarget.style.transform = "translateX(5px)";
  };
  const unhoverStyle = (e) => {
    e.currentTarget.style.color = "#d1d5db";
    e.currentTarget.style.transform = "translateX(0)";
  };

  return (
    <footer style={{ background: "#0a0a0a", color: "#d1d5db", padding: "60px 20px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "40px",
        maxWidth: "1200px",
        margin: "auto"
      }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h2 style={{ color: "white" }}>FoodApp</h2>
          <p>A modern food delivery platform built for speed, convenience, and great user experience.</p>
        </div>

        <div style={{ flex: 1, minWidth: 150 }}>
          <h4 style={{ color: "white" }}>Company</h4>
          {["About Us", "Careers", "Blog"].map((link, i) => (
            <p key={i} style={{ margin: "10px 0", cursor: "pointer", transition: "0.3s" }}
               onMouseOver={hoverStyle} onMouseOut={unhoverStyle}>{link}</p>
          ))}
        </div>

        <div style={{ flex: 1, minWidth: 150 }}>
          <h4 style={{ color: "white" }}>Support</h4>
          {["Help Center", "Terms of Service", "Privacy Policy"].map((link, i) => (
            <p key={i} style={{ margin: "10px 0", cursor: "pointer", transition: "0.3s" }}
               onMouseOver={hoverStyle} onMouseOut={unhoverStyle}>{link}</p>
          ))}
        </div>

        <div style={{ flex: 1, minWidth: 220 }}>
          <h4 style={{ color: "white" }}>Contact</h4>
          <p>Email: support@foodapp.com</p>
          <p>Phone: +234 000 000 0000</p>

          <h4 style={{ marginTop: 20, color: "white" }}>Newsletter</h4>
          <div style={{ display: "flex", marginTop: 10, flexWrap: "wrap", gap: "5px" }}>
            <input id="email" placeholder="Your email" style={{
              padding: 10,
              border: "none",
              outline: "none",
              borderRadius: "6px 0 0 6px",
              flex: 1,
              minWidth: 150
            }} />
            <button onClick={subscribe} style={{
              padding: "10px 15px",
              border: "none",
              background: "#ff6700",
              color: "white",
              borderRadius: "0 6px 6px 0",
              cursor: "pointer"
            }}
              onMouseOver={e => e.currentTarget.style.background = "#e65a00"} 
              onMouseOut={e => e.currentTarget.style.background = "#ff6700"}
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 40, fontSize: 13, color: "#9ca3af" }}>
        © 2026 FoodApp. All rights reserved.
      </div>

      {/* Responsive CSS */}
      <style>
        {`
          @media (max-width: 1024px) {
            footer div[style*="flex-wrap: wrap"] > div {
              flex: 1 1 45%;
            }
          }
          @media (max-width: 768px) {
            footer div[style*="flex-wrap: wrap"] {
              flex-direction: column;
              align-items: center;
            }
            footer div[style*="flex-wrap: wrap"] > div {
              flex: 1 1 100%;
              max-width: 90%;
              text-align: center;
            }
            footer div[style*="display: flex; margin-top: 10px;"] {
              flex-direction: column;
            }
            footer div[style*="display: flex; margin-top: 10px;"] input,
            footer div[style*="display: flex; margin-top: 10px;"] button {
              width: 100% !important;
              border-radius: 6px !important;
            }
          }
          @media (max-width: 480px) {
            footer h2 { font-size: 24px; }
            footer h4 { font-size: 16px; }
            footer p, footer input, footer button { font-size: 13px; }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;