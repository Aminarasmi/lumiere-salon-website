
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            <span className="brand-name">LUMIÈRE</span>
            <span className="brand-subtitle">BEAUTY & SPA</span>
          </Link>

          <p>
            A thoughtful approach to beauty, wellness
            and the art of self-care.
          </p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div className="footer-column">
          <h4>GET IN TOUCH</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/booking">Book Appointment</Link>
          <span>hello@lumierebeauty.com</span>
          <span>+91 98765 43210</span>
        </div>

        <div className="footer-column">
          <h4>VISIT US</h4>
          <span>Mon – Sat</span>
          <span>9:00 AM – 8:00 PM</span>
          <span>Sunday: 10:00 AM – 5:00 PM</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 LUMIÈRE BEAUTY & SPA</span>
        <span>MADE WITH CARE & ELEGANCE</span>
      </div>
    </footer>
  );
}

export default Footer;
