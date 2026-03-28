import React, { useState } from "react";
import Navbar from "../components/Navbar";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => alert(`Signup with ${email}`);
  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>Signup</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleSignup}>Signup</button>
      </div>
    </>
  );
};

export default Signup;