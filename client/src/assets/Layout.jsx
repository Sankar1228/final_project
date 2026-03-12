import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <Outlet />
      </div>

      <Footer />
    </>
  );
};

export default Layout;