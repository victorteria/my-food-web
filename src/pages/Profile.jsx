import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {
  // In real app, fetch user info from context or API
  const user = { name: "John Doe", email: "john@example.com", phone: "+234 000 000 0000" };

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>My Profile</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <h3>Update Profile</h3>
        <input placeholder="Name" defaultValue={user.name} />
        <input placeholder="Email" defaultValue={user.email} />
        <input placeholder="Phone" defaultValue={user.phone} />
        <button>Update Profile</button>
      </div>
      <Footer />
    </>
  );
};

export default Profile;