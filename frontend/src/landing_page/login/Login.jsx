
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/login`,
      { email, password },
      { withCredentials: true }
    );

    setMessage(res.data.message);

    // Redirect to Dashboard
    window.location.href = import.meta.env.VITE_DASHBOARD_URL;

  } catch (err) {
    setMessage(err.response?.data?.message || "Login Unsuccessful");
  }
};

  return (
    <div className="container my-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Login</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" type="email" placeholder="Email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="form-control mb-3" type="password" placeholder="Password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn btn-primary w-100" type="submit">Login</button>
      </form>
      <p className="mt-3">{message}</p>
      <p className="mt-3">Dont have Account? <Link to="/signup">Signup</Link></p>
    
    </div>
     
  );
};

export default Login;