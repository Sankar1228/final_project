import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2>CourseHub</h2>
          <p>Learn. Build. Succeed.</p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Courses</p>
          <p>Login</p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@coursehub.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 CourseHub | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;