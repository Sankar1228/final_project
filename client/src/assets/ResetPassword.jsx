import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "./Layout";

const ResetPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const reset = async () => {
    await fetch("http://localhost:5000/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, password })
    });
    navigate("/signin");
  };

  return (
    <Layout>
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h4 className="text-center mb-3">Reset Password</h4>
        <input className="form-control mb-2" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
        <input className="form-control mb-2" placeholder="OTP" onChange={(e)=>setOtp(e.target.value)} />
        <input className="form-control mb-3" type="password" placeholder="New Password" onChange={(e)=>setPassword(e.target.value)} />
        <button className="btn btn-primary w-100" onClick={reset}>Reset</button>
      </div>
    </div>
    </Layout>
  );
};

export default ResetPassword;
