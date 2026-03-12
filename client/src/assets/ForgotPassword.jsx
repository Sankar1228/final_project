import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "./Layout";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
    await fetch("http://localhost:5000/api/auth/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    navigate("/reset");
  };

  return (
    <Layout>
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h4 className="text-center mb-3">Forgot Password</h4>
        <input className="form-control mb-3" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
        <button className="btn btn-warning w-100" onClick={sendOtp}>Send OTP</button>
      </div>
    </div>
    </Layout>
  );
};

export default ForgotPassword;
