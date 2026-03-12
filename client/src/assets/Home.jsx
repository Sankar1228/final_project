import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="text-center mt-5">
      <h1>Welcome to Course Website</h1>

      <button 
        className="btn btn-primary mt-3"
        onClick={() => navigate("/coursesGallery")}
      >
        View Courses
      </button>

    </div>
  );
}

export default Home;