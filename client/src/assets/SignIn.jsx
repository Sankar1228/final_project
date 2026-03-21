import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const SignIn = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const success = await signIn(email, password);

      if (success) {
        alert("Login Successful ✅");
        navigate("/dashboard");
      } else {
        alert("Invalid login credentials");
      }

    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Sign In</h3>

        <form onSubmit={handleLogin}>

          <input
            className="form-control mb-3"
            placeholder="Email"
            type="email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="form-control mb-3"
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-success w-100">
            Login
          </button>

        </form>

        <div className="text-center mt-3">
          <Link to="/forgot">Forgot Password?</Link>
          <br />
          <Link to="/signup">Create Account</Link>
        </div>

      </div>
    </div>
  );
};

export default SignIn;