import { useNavigate } from "react-router-dom";

function CourseDetails() {

  const navigate = useNavigate();

  const addToCart = () => {

    // cart logic here
    alert("Course added to cart");

    // go to cart page
    navigate("/cart");
  };

  return (
    <div>
      <h2>Course Details</h2>

      <button onClick={addToCart}>
        Add to Cart
      </button>

    </div>
  );
}

export default CourseDetails;