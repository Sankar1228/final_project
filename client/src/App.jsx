import { Routes, Route } from "react-router-dom";

import Layout from "./assets/Layout";
import Home from "./assets/Home";
import SignUp from "./assets/SignUp";
import SignIn from "./assets/SignIn";
import CourseGallery from "./assets/CourseGallery";
import Cart from "./assets/Cart";
import MyCourses from "./assets/MyCourses";
import Dashboard from "./assets/Dashboard";
import EditProfile from "./assets/EditProfile";
import CourseDetails from "./assets/CourseDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="coursesGallery" element={<CourseGallery />} />
        <Route path="course/:id" element={<CourseDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="mycourses" element={<MyCourses />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="edit" element={<EditProfile />} />

      </Route>
    </Routes>
  );
}

export default App;