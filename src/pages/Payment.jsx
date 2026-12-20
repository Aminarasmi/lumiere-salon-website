
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const service = booking.service || "Facial Treatment";
  const price = Number(booking.price) || 1500;

  const handlePayment = () => {
    const bookingReference =
      `LUM-${Date.now().toString().slice(-8)}`;

    const confirmedBooking = {
      ...booking,
      id: Date.now(),
      bookingReference,
      service,
      price,
      paymentMethod,
      bookingDate: booking.date || "",
      bookingTime: booking.time || "",
      status: "Pending",
      payment:
        paymentMethod === "Pay at Salon"
          ? "Pay at Salon"
          : "Demo - Not Processed",
      createdAt: new Date().toISOString()
    };

    // Save booking in localStorage
    let existingBookings = [];

    try {
      existingBookings = JSON.parse(
        localStorage.getItem("lumiereBookings") || "[]"
      );

      if (!Array.isArray(existingBookings)) {
        existingBookings = [];
      }
    } catch {
      existingBookings = [];
    }

    existingBookings.push(confirmedBooking);

    localStorage.setItem(
      "lumiereBookings",
      JSON.stringify(existingBookings)
    );

    // Navigate to success page
    navigate("/payment-success", {
      state: confirmedBooking
    });
  };

  return (
    <div className="payment-page">
      <div className="payment-container">

        <div className="payment-heading">
          <span>COMPLETE YOUR RESERVATION</span>
          <h1>Secure Your Appointment</h1>
          <p>
            A little time for yourself begins here.
          </p>
        </div>

        <div className="payment-content">

          <div className="payment-methods">
            <h2>Payment Method</h2>
            <p>Select your preferred payment option.</p>

            {["UPI", "Card", "Pay at Salon"].map((method) => (
              <label
                key={method}
                className={`payment-option ${
                  paymentMethod === method ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />

                <div>
                  <h3>{method}</h3>
                  <span>
                    {method === "UPI"
                      ? "Google Pay, PhonePe, Paytm"
                      : method === "Card"
                      ? "Credit and Debit Cards"
                      : "Pay when you visit our salon"}
                  </span>
                </div>
              </label>
            ))}
          </div>

          <div className="payment-summary">
            <h2>Booking Summary</h2>

            <div className="summary-row">
              <span>Service</span>
              <span>{service}</span>
            </div>

            <div className="summary-row">
              <span>Date</span>
              <span>{booking.date || "To be confirmed"}</span>
            </div>

            <div className="summary-row">
              <span>Time</span>
              <span>{booking.time || "To be confirmed"}</span>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <h2>₹{price.toLocaleString("en-IN")}</h2>
            </div>

            <button onClick={handlePayment}>
              Confirm Booking
            </button>

            <p className="secure-note">
              Your experience at LUMIÈRE awaits.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Payment;
