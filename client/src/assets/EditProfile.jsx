import { useState } from "react";
import axios from "axios";

const EditProfile = () => {
  const [profile, setProfile] = useState(JSON.parse(localStorage.getItem("user")) || {});

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await axios.put("http://localhost:5000/api/auth/profile", profile, {
      headers: { Authorization: `Bearer ${token}` }
    });

    localStorage.setItem("user", JSON.stringify(res.data.user));
    alert("Profile Updated");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-3">Edit Profile</h3>

        <form onSubmit={save}>
          <input className="form-control mb-2" name="name" value={profile.name || ""} onChange={handleChange} />
          <input className="form-control mb-2" name="username" value={profile.username || ""} onChange={handleChange} />
          <input className="form-control mb-2" name="email" value={profile.email || ""} onChange={handleChange} />
          <textarea className="form-control mb-2" name="bio" value={profile.bio || ""} onChange={handleChange}></textarea>
          <button className="btn btn-success w-100">Save</button>
          <button className="btn btn-primary mt-3">Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
