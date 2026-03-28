import React from "react";

const Hero = ({ onBrowse }) => {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <h1 style={{
        fontSize: "48px",
        marginBottom: 20,
        lineHeight: 1.2,
        maxWidth: 900,
        marginLeft: "auto",
        marginRight: "auto"
      }}>
        Good Food. <span style={{ color: "#ff6700" }}>Fast Delivery.</span>
      </h1>

      <p style={{
        maxWidth: 600,
        margin: "20px auto",
        color: "#d1d5db",
        fontSize: "18px",
        lineHeight: 1.5
      }}>
        Discover meals from top kitchens around you. Fresh, affordable, and delivered in minutes.
      </p>

      <button
        onClick={onBrowse}
        style={{
          padding: "16px 30px",
          background: "#ff6700",
          border: "none",
          borderRadius: 10,
          color: "white",
          fontSize: 16,
          cursor: "pointer",
          transition: "0.3s"
        }}
        onMouseOver={e => e.currentTarget.style.background = "#e65a00"}
        onMouseOut={e => e.currentTarget.style.background = "#ff6700"}
      >
        Start Ordering
      </button>

      <div style={{ marginTop: 40 }}>
        <img
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80"
          alt="Delicious food hero"
          style={{
            width: "100%",
            maxWidth: 900,
            borderRadius: 20,
            boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
            height: "auto"
          }}
        />
      </div>

      {/* Responsive styles */}
      <style>
        {`
          @media (max-width: 1024px) {
            h1 {
              font-size: 40px !important;
            }
            p {
              font-size: 16px !important;
            }
          }

          @media (max-width: 768px) {
            h1 {
              font-size: 32px !important;
            }
            p {
              font-size: 14px !important;
            }
            button {
              padding: 14px 25px !important;
              font-size: 14px !important;
            }
          }

          @media (max-width: 480px) {
            h1 {
              font-size: 28px !important;
            }
            p {
              font-size: 13px !important;
            }
            button {
              padding: 12px 20px !important;
              font-size: 13px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Hero;