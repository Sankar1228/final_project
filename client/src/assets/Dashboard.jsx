import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container my-5">
        <div className="card shadow-lg">
          <div className="card-body text-center">
            <h2 className="card-title mb-3">
              Welcome, <span className="text-primary">{user?.name}</span>
            </h2>

            <p className="card-text">
              <strong>Email:</strong> {user?.email}
            </p>

            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/edit")}
              >
                Edit Profile
              </button>

              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
