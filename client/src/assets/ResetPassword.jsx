import { useState } from "react";
import axios from "axios";

const ResetPassword = () => {

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/reset",
        { email, otp, password }
      );

      alert(res.data.msg);

    } catch (error) {

      alert("Reset failed");

    }

  };

  return (

    <div className="container mt-5">

      <h3>Reset Password</h3>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="OTP"
          onChange={(e) => setOtp(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="New Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success">
          Reset Password
        </button>

      </form>

    </div>

  );

};

export default ResetPassword;