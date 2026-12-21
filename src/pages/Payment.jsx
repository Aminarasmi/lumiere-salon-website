
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../lib/supabase";
import "../styles/Payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const service = booking.service || "Facial Treatment";
  const price = Number(booking.price) || 1500;

  const handlePayment = async (paymentOutcome) => {
    if (!booking.appointmentId) {
      setError("Appointment ID is missing. Please make your booking again.");
      return;
    }

    if (processing) return;

    setProcessing(true);
    setError("");

    try {
      const { data, error: functionError } =
        await supabase.functions.invoke("process-demo-payment", {
          body: {
            appointmentId: booking.appointmentId,
            paymentMethod,
            paymentOutcome,
          },
        });

      if (functionError) {
        throw new Error(
          data?.error || functionError.message || "Payment processing failed."
        );
      }

      if (!data?.success) {
        throw new Error(data?.error || "Unable to process payment.");
      }

      const confirmedBooking = {
        ...booking,
        id: booking.appointmentId,
        bookingReference: `LUM-${booking.appointmentId
          .replace(/-/g, "")
          .slice(-8)
          .toUpperCase()}`,
        service,
        price,
        paymentMethod,
        paymentStatus: data.appointment.payment_status,
        paymentReference: data.appointment.payment_reference,
        status: data.appointment.status,
        createdAt: new Date().toISOString(),
      };

      if (paymentOutcome === "failed") {
        setError(
          "Demo payment failed. Your appointment remains pending. You can try again."
        );
        return;
      }

      navigate("/payment-success", {
        state: confirmedBooking,
      });
    } catch (err) {
      console.error("Payment error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const isPayAtSalon = paymentMethod === "Pay at Salon";

  return (
    <div className="payment-page">
      <div className="payment-container">

        <div className="payment-heading">
          <span>COMPLETE YOUR RESERVATION</span>
          <h1>Secure Your Appointment</h1>
          <p>A little time for yourself begins here.</p>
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
                  onChange={() => {
                    setPaymentMethod(method);
                    setError("");
                  }}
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

            {error && (
              <p role="alert" className="payment-error">
                {error}
              </p>
            )}

            
            <button
              onClick={() =>
                handlePayment(
                  isPayAtSalon ? "pay_at_salon" : "success"
                )
              }
              disabled={processing}
            >
              {processing ? "Processing..." : "Confirm Booking"}
            </button>

            <p className="secure-note">
              This is a demonstration payment system. No actual money will
              be charged.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Payment;
