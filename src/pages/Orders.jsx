import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Orders = () => {
  // Sample orders data; in a real app, fetch from API
  const orders = [
    { id: 1, item: "Burger Meal", status: "Delivered", date: "2026-03-25" },
    { id: 2, item: "Rice Bowl", status: "In Progress", date: "2026-03-27" },
    { id: 3, item: "Healthy Salad", status: "Cancelled", date: "2026-03-20" },
  ];

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>My Orders</h2>
        {orders.length === 0 ? (
          <p>You have no orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="cart-item">
              <div>
                <p><strong>{order.item}</strong></p>
                <p>Status: {order.status}</p>
                <p>Date: {order.date}</p>
              </div>
            </div>
          ))
        )}
      </div>
      <Footer />
    </>
  );
};

export default Orders;