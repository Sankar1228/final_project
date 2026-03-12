import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          CourseApp
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/coursesGallery">Courses</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link position-relative" to="/cart">
                Cart
                {cart.length > 0 && (
                  <span className="badge bg-danger ms-1">
                    {cart.length}
                  </span>
                )}
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/mycourses">
                My Courses
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Dashboard
              </Link>
            </li>

            {/* If user logged in */}
            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/edit">
                    👤 Profile
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger ms-2"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/signin">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-success ms-2" to="/signup">
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;