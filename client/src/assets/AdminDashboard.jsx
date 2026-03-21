import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalCourses: 0,
  });

  const [courseData, setCourseData] = useState({
    name: "",
    description: "",
    price: "",
    content: "",
    level: "",
    image: null,
  });

  const [editIndex, setEditIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);

  /* ================= AUTH + FETCH ================= */
  useEffect(() => {
  const token =
    localStorage.getItem("adminToken") ||
    localStorage.getItem("token");

  if (!token) {
    navigate("/admin/login");
    return;
  }

  // DASHBOARD
  axios
    .get("http://localhost:5000/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => setStats(res.data))
    .catch((err) => console.log("Dashboard error:", err));

  // COURSES
  axios
    .get("http://localhost:5000/api/admin/courses", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => setCourses(res.data))
    .catch((err) => console.log("Courses error:", err));

  // USERS
  axios
    .get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => setUsers(res.data))
    .catch((err) => console.log("Users error:", err));

}, [navigate]);
  /* ================= UTILS ================= */
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) setShowModal(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const logout = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("token"); // ADD THIS
  navigate("/admin/login");
};

  /* ================= COURSE CRUD ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setCourseData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const openAddModal = () => {
    setCourseData({
      name: "",
      description: "",
      price: "",
      content: "",
      level: "",
      image: null,
    });
    setEditIndex(null);
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setCourseData(courses[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  const saveCourse = async () => {
    const token = localStorage.getItem("token") || localStorage.getItem("adminToken");
    const { name, description, price, content, level } = courseData;

    if (!name || !description || !price || !content || !level) {
      return alert("All fields required");
    }

    try {
      const formData = new FormData();
      Object.entries(courseData).forEach(([key, val]) => {
        if (val) formData.append(key, val);
      });

      if (editIndex !== null) {
        const courseId = courses[editIndex]._id;
        const res = await axios.put(
          `http://localhost:5000/api/admin/courses/${courseId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        const updated = [...courses];
        updated[editIndex] = res.data;
        setCourses(updated);
      } else {
        const res = await axios.post(
          "http://localhost:5000/api/admin/courses",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        setCourses([...courses, res.data]);
      }
      setShowModal(false);
    } catch {
      alert("Course save failed");
    }
  };

  const deleteCourse = async (index) => {
    if (!window.confirm("Delete this course?")) return;
    const token = localStorage.getItem("token") || localStorage.getItem("adminToken");
    const courseId = courses[index]._id;

    try {
      await axios.delete(`http://localhost:5000/api/admin/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(courses.filter((_, i) => i !== index));
    } catch {
      alert("Delete failed");
    }
  };

  /* ================= UI RENDER ================= */
  return (
    <div className="container-fluid p-0 bg-light min-vh-100">
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-4 shadow">
        <span className="navbar-brand h4 mb-0">Admin Dashboard</span>
        <button className="btn btn-outline-danger btn-sm" onClick={logout}>
          Logout
        </button>
      </nav>

      {/* STATS AREA */}
      <div className="container mt-4">
        <div className="row">
          <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} color="primary" />
          <StatCard title="Orders" value={stats.totalOrders} color="success" />
          <StatCard title="Users" value={stats.totalUsers} color="info" />
          <StatCard title="Courses" value={stats.totalCourses} color="warning" />
        </div>
      </div>

      {/* TABLES & MANAGEMENT GRID */}
      <div className="container mt-4 mb-5">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="card shadow-sm h-100">
              <div className="card-header bg-primary text-white fw-bold">Registered Users</div>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={u._id}>
                        <td>{i + 1}</td>
                        <td>{u.name}</td>
                        <td className="small text-muted">{u.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card shadow-sm h-100">
              <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                <span className="fw-bold">Course Management</span>
                <button className="btn btn-light btn-sm fw-bold" onClick={openAddModal}>
                  + Add Course
                </button>
              </div>
              <div className="card-body">
                {courses.map((c, i) => (
                  <div key={c._id} className="d-flex align-items-center justify-content-between border rounded p-2 mb-2 bg-white shadow-sm">
                    <div className="d-flex align-items-center gap-3">
                      {c.image ? (
                        <img
                          src={`http://localhost:5000/uploads/${c.image}`}
                          alt={c.name}
                          width="50"
                          height="50"
                          className="rounded object-fit-cover shadow-sm"
                        />
                      ) : (
                        <div className="bg-secondary text-white rounded d-flex align-items-center justify-content-center" style={{ width: 50, height: 50, fontSize: '10px' }}>No Img</div>
                      )}
                      <div>
                        <div className="fw-bold">{c.name}</div>
                        <div className="text-muted small">₹{c.price} • {c.level}</div>
                      </div>
                    </div>
                    <div>
                      <button className="btn btn-warning btn-sm me-1" onClick={() => openEditModal(i)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteCourse(i)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COURSE MODAL */}
      {showModal && (
        <div 
          className="modal d-block" 
          style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1060 }}
          onClick={() => setShowModal(false)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content p-4 shadow-lg border-0">
              <h5 className="mb-4 fw-bold">{editIndex !== null ? "Edit Course" : "Add New Course"}</h5>
              
              <input className="form-control mb-2" name="name" placeholder="Name" value={courseData.name} onChange={handleChange} />
              <input className="form-control mb-2" name="description" placeholder="Description" value={courseData.description} onChange={handleChange} />
              
              <div className="row g-2 mb-2">
                <div className="col-6">
                  <input className="form-control" name="price" placeholder="Price" value={courseData.price} onChange={handleChange} />
                </div>
                <div className="col-6">
                  <input className="form-control" name="level" placeholder="Level" value={courseData.level} onChange={handleChange} />
                </div>
              </div>
              
              <input className="form-control mb-3" name="content" placeholder="Content" value={courseData.content} onChange={handleChange} />
              
              <label className="small text-muted mb-1">Thumbnail</label>
              <input type="file" className="form-control mb-4" name="image" onChange={handleChange} />

              {/* BUTTON GROUP - Ensures Cancel is visible alongside Save */}
              <div className="d-flex gap-2">
                <button className="btn btn-success flex-grow-1 py-2 fw-bold" onClick={saveCourse}>
                  {editIndex !== null ? "Update" : "Save"}
                </button>
                <button 
                  className="btn btn-secondary flex-grow-1 py-2 fw-bold" 
                  type="button" 
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ===== STAT CARD COMPONENT ===== */
const StatCard = ({ title, value, color }) => (
  <div className="col-md-3 mb-3">
    <div className={`card shadow-sm border-start border-${color} border-4 text-center h-100`}>
      <div className="card-body py-4">
        <div className="text-uppercase small fw-bold text-muted mb-1">{title}</div>
        <h3 className={`text-${color} mb-0 fw-bold`}>{value}</h3>
      </div>
    </div>
  </div>
);

export default AdminDashboard;