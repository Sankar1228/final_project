import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Layout from "./Layout";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return alert("All fields required");

    await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    navigate("/signin");
  };

  return (
  
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Create Account</h3>

        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
          <input className="form-control mb-3" type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
          <input className="form-control mb-3" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn btn-primary w-100">Sign Up</button>
        </form>

        <p className="text-center mt-3">
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  
  );
};

export default SignUp;
