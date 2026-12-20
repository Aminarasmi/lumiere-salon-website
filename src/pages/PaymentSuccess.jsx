
import { useLocation, Link } from "react-router-dom";
import "../styles/PaymentSuccess.css";

function PaymentSuccess() {
  const location = useLocation();
  const booking = location.state || {};

  const bookingReference =
    booking.bookingReference ||
    `LUM-${Date.now().toString().slice(-8)}`;

  return (
    <main className="payment-success-page">
      <div className="payment-success-card">

        <div className="success-check">✓</div>

        <span className="section-label">
          LUMIÈRE BEAUTY & SPA
        </span>

        <h1>Thank You!</h1>

        <h2>Your Appointment is Confirmed.</h2>

        <p>
          We look forward to welcoming you.
          Your moment of relaxation awaits.
        </p>

        <div className="success-booking-details">

          <div>
            <span>Booking Reference</span>
            <strong>{bookingReference}</strong>
          </div>

          <div>
            <span>Guest Name</span>
            <strong>{booking.name || "Guest"}</strong>
          </div>

          <div>
            <span>Service</span>
            <strong>{booking.service || "Facial Treatment"}</strong>
          </div>

          <div>
            <span>Appointment Date</span>
            <strong>{booking.date || "To be confirmed"}</strong>
          </div>

          <div>
            <span>Appointment Time</span>
            <strong>{booking.time || "To be confirmed"}</strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{booking.paymentMethod || "Not specified"}</strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong>
              ₹{Number(booking.price || 1500).toLocaleString("en-IN")}
            </strong>
          </div>

        </div>

        <p className="success-note">
          This is a demonstration confirmation.
          No actual payment has been processed.
        </p>

        <Link to="/" className="success-home-button">
          BACK TO HOME
        </Link>

        <Link to="/booking" className="success-home-button">
             BOOK ANOTHER APPOINTMENT
        </Link>

      </div>
    </main>
  );
}

export default PaymentSuccess;
