
import { useLocation, Link } from "react-router-dom";
import "../styles/PaymentSuccess.css";

function PaymentSuccess() {
  const location = useLocation();
  const booking = location.state || {};

  const bookingReference =
    booking.bookingReference ||
    (booking.appointmentId
      ? `LUM-${booking.appointmentId.replace(/-/g, "").slice(-8).toUpperCase()}`
      : "Not available");

  const isPayAtSalon = booking.paymentMethod === "Pay at Salon";
  const isDemoSuccessful = booking.paymentStatus === "Demo Successful";

  const paymentStatus = isPayAtSalon
    ? "Payment Pending"
    : isDemoSuccessful
    ? "Demo Payment Successful"
    : "Payment Status Unavailable";

  const confirmationTitle = isPayAtSalon
    ? "Your Appointment is Confirmed."
    : isDemoSuccessful
    ? "Your Payment is Successful!"
    : "Booking Received.";

  const confirmationMessage = isPayAtSalon
    ? "Your appointment is reserved. You can complete the payment when you visit our salon."
    : isDemoSuccessful
    ? "Your demonstration payment was successful. We look forward to welcoming you."
    : "Your booking details have been received.";

  return (
    <main className="payment-success-page">
      <div className="payment-success-card">

        <div className="success-check">✓</div>

        <span className="section-label">
          LUMIÈRE BEAUTY & SPA
        </span>

        <h1>Thank You!</h1>

        <h2>{confirmationTitle}</h2>

        <p>{confirmationMessage}</p>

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
            <span>Payment Status</span>
            <strong>{paymentStatus}</strong>
          </div>

          {booking.paymentReference && (
            <div>
              <span>Payment Reference</span>
              <strong>{booking.paymentReference}</strong>
            </div>
          )}

          <div>
            <span>Total Amount</span>
            <strong>
              ₹{Number(booking.price || 1500).toLocaleString("en-IN")}
            </strong>
          </div>

        </div>

        <p className="success-note">
          This is a demonstration payment system.
          No actual money has been charged.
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
