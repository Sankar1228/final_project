import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "./CartContext.jsx";

const CourseCard = ({ course }) => {
  const [purchased, setPurchased] = useState(false);
  const { addToCart } = useContext(CartContext);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Only check enrollment if a user token exists
    if (token && course._id) {
      axios.get(`http://localhost:5000/api/enrollments/check/${course._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setPurchased(res.data.purchased))
      .catch(err => console.log("Enrollment check failed", err));
    }
  }, [course._id, token]);

  const handleAddToCart = () => {
    addToCart(course);
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        {course.image ? (
          <img 
            src={`http://localhost:5000/uploads/${course.image}`} 
            className="card-img-top" 
            alt={course.name} 
            style={{ height: "200px", objectFit: "cover" }}
            // Error handling for broken image paths
            onError={(e) => { e.target.src = "https://via.placeholder.com/300x200?text=No+Image"; }}
          />
        ) : (
          <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: "200px" }}>
            <span className="text-muted">No Preview Available</span>
          </div>
        )}
        <div className="card-body">
          <h5 className="card-title fw-bold">{course.name}</h5>
          <p className="card-text small text-muted" style={{ height: "45px", overflow: "hidden" }}>
            {course.description}
          </p>
          <div className="d-flex justify-content-between align-items-center mt-3">
             <span className="h5 mb-0 text-primary">₹{course.price}</span>
             <span className="badge rounded-pill bg-info text-dark">{course.level}</span>
          </div>
        </div>
        <div className="card-footer bg-white border-top-0 pb-3">
          <button 
            className={`btn w-100 fw-bold ${purchased ? "btn-secondary" : "btn-outline-primary"}`}
            disabled={purchased}
            onClick={handleAddToCart}
          >
            {purchased ? "✓ Enrolled" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

const CourseGallery = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching from the public course endpoint
    axios.get("http://localhost:5000/api/courses")
      .then((res) => {
        // Ensure we are setting an array even if the API returns a single object
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load courses", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold mb-2">Available Courses</h2>
      <p className="text-center text-muted mb-4">Explore our latest professional programs</p>
      <hr className="mb-5" />
      
      <div className="row">
        {!loading ? (
          courses.length > 0 ? (
            courses.map((course) => (
              <CourseCard key={course._id || Math.random()} course={course} />
            ))
          ) : (
            <div className="text-center py-5">
              <h4>No courses found.</h4>
              <p className="text-muted">New courses will appear here once added by the Admin.</p>
            </div>
          )
        ) : (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2">Connecting to server...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseGallery;