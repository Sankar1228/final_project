import axios from "axios";
import { useContext } from "react";
import { CartContext } from "./CartContext.jsx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, c) => sum + c.price, 0);

const handlePayment = async () => {

  try {

    const token = localStorage.getItem("token");

    const course = cart[0];

    const order = await axios.post(
      "http://localhost:5000/api/payment/create-order",
      {
        courseId: course._id,
        amount: course.price
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const options = {

      key: "rzp_test_yourkey",

      amount: order.data.amount,
      currency: "INR",
      order_id: order.data.id,

      handler: async function (response) {

        await axios.post(
          "http://localhost:5000/api/payment/verify",
          response,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Payment Successful 🎉");

      }

    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();

  } catch (error) {

    console.log(error);
    alert("Payment failed");

  }

};  return (
    <div className="container mt-4">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <p>No courses in cart</p>
      ) : (
        <>
          {cart.map((c) => (
            <div key={c._id} className="border p-3 mb-3">
              <h5>{c.name}</h5>
              <p>Price: ₹{c.price}</p>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => removeFromCart(c._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h4>Total: ₹{total}</h4>

          <button
            className="btn btn-success"
            onClick={handlePayment}
          >
            Proceed to Pay
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;