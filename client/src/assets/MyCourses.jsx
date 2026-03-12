import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/enrollments/my-courses",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("MY COURSES:", res.data); // 🔥 DEBUG LINE
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMyCourses();
  }, []);

  return (
    <div className="container mt-4">
      <h2>My Courses</h2>

      {courses.length === 0 && <p>No courses purchased yet.</p>}

      <div className="row">
        {courses.map((item) => (
          <div className="col-md-4 mb-3" key={item._id}>
            <div className="card shadow">

              {item.courseId?.image && (
                <img
                  src={`http://localhost:5000/uploads/${item.courseId.image}`}
                  className="card-img-top"
                  alt={item.courseId.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
              )}

              <div className="card-body">
                <h5>{item.courseId?.name}</h5>
                <p>{item.courseId?.level}</p>
                <p>₹{item.courseId?.price}</p>

                <button
                  className="btn btn-primary w-100"
                  onClick={() =>
                    navigate(`/course/${item.courseId._id}`)
                  }
                >
                  View Course
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
