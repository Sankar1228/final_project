import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // Typing animation
  const texts = ["Learn Faster", "Build Skills", "Get Placed"];
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);

  useEffect(() => {
    if (subIndex < texts[index].length) {
      setTimeout(() => {
        setDisplayText((prev) => prev + texts[index][subIndex]);
        setSubIndex(subIndex + 1);
      }, 100);
    } else {
      setTimeout(() => {
        setDisplayText("");
        setSubIndex(0);
        setIndex((prev) => (prev + 1) % texts.length);
      }, 1500);
    }
  }, [subIndex, index]);

  return (
    <div className="home-container">

      {/* Particles */}
      <div className="particles"></div>

      {/* Main Content */}
      <div className="glass-card">
        <h1 className="main-title">Course Platform</h1>

        <h2 className="typing-text">{displayText}|</h2>

        <p className="subtitle">
          Upgrade your skills with premium courses and real-world projects.
        </p>

        <button
          className="premium-btn"
          onClick={() => navigate("/coursesGallery")}
        >
          Explore Courses →
        </button>
      </div>

    </div>
  );
}

export default Home;