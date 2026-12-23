import Navbar from '../Navbar';
import Footer from '../Footer';
import { Link } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      import.meta.env.VITE_API_URL + "/signup",
      { email, password },
      { withCredentials: true }
    );

    setMessage(res.data.message);
  } catch (err) {
    setMessage(err.response?.data?.message || "Signup error");
  }
};

 
return (
  <div className="signup-container">
    <form className="signup-form" onSubmit={handleSubmit}>
      
      <h2>Create Account</h2>
      <p className="subtitle">Sign up to get started</p>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit">Create Account</button>

      <p className="message">{message}</p>
       <p className="mt-3">
  Already have an account? <Link to="/login">Login</Link>
</p>
    </form>
   
  </div>
);
};


export default Signup;