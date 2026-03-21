import { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot",
        { email }
      );

      alert(res.data.msg);

    } catch (error) {

      alert("Error sending OTP");

    }

  };

  return (

    <div className="container mt-5">

      <h3>Forgot Password</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary">
          Send OTP
        </button>

      </form>

    </div>

  );

};

export default ForgotPassword;