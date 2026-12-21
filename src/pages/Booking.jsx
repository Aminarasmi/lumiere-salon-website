
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Booking() {
  const navigate = useNavigate();

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const [availableServices, setAvailableServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [bookedAppointments, setBookedAppointments] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ];

  // Convert database time into booking form format
  const formatTime = (value) => {
    const [hours, minutes] = value.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;

    return `${String(displayHour).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")} ${period}`;
  };

  // Convert booking form time into database format
  const convertTime = (time) => {
    const [timePart, period] = time.split(" ");
    let [hours, minutes] = timePart.split(":").map(Number);

    if (period === "PM" && hours !== 12) {
      hours += 12;
    }

    if (period === "AM" && hours === 12) {
      hours = 0;
    }

    return `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:00`;
  };

  // Fetch active services from Supabase
  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from("services")
        .select("id, name, category, description, price, duration")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Error loading booking services:", error.message);
        setErrorMessage(
          "Unable to load services. Please try again later."
        );
      } else {
        setAvailableServices(data || []);
      }

      setLoadingServices(false);
    };

    fetchServices();
  }, []);

  // Fetch booked appointments whenever the selected date changes
  
useEffect(() => {
  let isActive = true;

  const fetchBookedAppointments = async () => {
    if (!formData.date) {
      setBookedAppointments([]);
      setLoadingSlots(false);
      return;
    }

    setLoadingSlots(true);

    const { data, error } = await supabase.rpc(
      "get_booked_slots",
      {
        p_date: formData.date,
      }
    );

    if (!isActive) return;

    if (error) {
      console.error("Availability loading error:", error.message);
      setBookedAppointments([]);
      setErrorMessage(
        "Unable to check appointment availability. Please try again."
      );
    } else {
      setBookedAppointments(data || []);
      setErrorMessage("");
    }

    setLoadingSlots(false);
  };

  fetchBookedAppointments();

  return () => {
    isActive = false;
  };
}, [formData.date]);


  // Group services by category
  const serviceOptions = {};

  availableServices.forEach((service) => {
    if (!serviceOptions[service.category]) {
      serviceOptions[service.category] = [];
    }

    serviceOptions[service.category].push(service);
  });

  const selectedService = availableServices.find(
    (service) => service.name === formData.service
  );

  // Handle form changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "category" ? { service: "" } : {}),
      ...(name === "date" ? { time: "" } : {}),
      ...(name === "service" ? { time: "" } : {}),
    }));

    setErrorMessage("");
  };

  // Check whether a new appointment overlaps an existing appointment
  const isSlotUnavailable = (slot) => {
    if (!selectedService || !slot) return false;

    const candidateStart = convertTime(slot)
      .split(":")
      .slice(0, 2)
      .map(Number);

    const candidateStartMinutes =
      candidateStart[0] * 60 + candidateStart[1];

    const candidateEndMinutes =
      candidateStartMinutes + Number(selectedService.duration);

    return bookedAppointments.some((appointment) => {
      if (
        appointment.duration_minutes === null ||
        Number(appointment.duration_minutes) <= 0
      ) {
        return true;
      }

      const [hours, minutes] = appointment.appointment_time
        .split(":")
        .map(Number);

      const bookedStartMinutes = hours * 60 + minutes;

      const bookedEndMinutes =
        bookedStartMinutes + Number(appointment.duration_minutes);

      // Check whether the two appointment periods overlap
      return (
        candidateStartMinutes < bookedEndMinutes &&
        bookedStartMinutes < candidateEndMinutes
      );
    });
  };

  // Handle appointment submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedService) {
      setErrorMessage("Please select a valid treatment.");
      return;
    }

    if (!formData.date || !formData.time) {
      setErrorMessage(
        "Please select an appointment date and time."
      );
      return;
    }

    if (isSlotUnavailable(formData.time)) {
      setErrorMessage(
        "This appointment overlaps with another booking. Please choose another time."
      );
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    const appointmentTime = convertTime(formData.time);

    // Save appointment in Supabase
    
const appointmentId = crypto.randomUUID();

const { error } = await supabase
  .from("appointments")
  .insert([
    {
      id: appointmentId,
      customer_name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service_id: selectedService.id,
      service_name: selectedService.name,
      appointment_date: formData.date,
      appointment_time: appointmentTime,
      message: formData.message.trim(),
      status: "Pending",
    },
  ]);

if (error) {
  console.error("Booking error:", error);

  if (error.code === "23505" || error.code === "23P01") {
    setErrorMessage(
      "Sorry, this appointment time is no longer available. Please choose another time."
    );
  } else {
    setErrorMessage(error.message);
  }

  return;
}

    if (error) {
      console.error("Error saving appointment:", error);

      // 23505 = duplicate appointment start time
      // 23P01 = overlapping appointment duration
      if (error.code === "23505" || error.code === "23P01") {
        setErrorMessage(
          "Sorry, this appointment time is no longer available. Please choose another time."
        );

        // Refresh availability after a booking conflict
        const { data } = await supabase
          .from("appointments")
          .select("appointment_time, duration_minutes")
          .eq("appointment_date", formData.date)
          .neq("status", "Cancelled");

        if (data) {
          setBookedAppointments(data);
        }
      } else {
        setErrorMessage(
          "We could not save your appointment. Please try again."
        );
      }

      setSubmitting(false);
      return;
    }

    // Continue to the existing payment page
    
      navigate("/payment", {
        state: {
          ...formData,
          appointmentId: appointmentId,
          service: selectedService.name,
          price: Number(selectedService.price),
        },
      });

  };

  return (
    <main className="booking-page">
      <section className="booking-hero">
        <span className="section-label">YOUR MOMENT OF SELF-CARE</span>
        <h1>
          Book an <em>Experience.</em>
        </h1>
        <p>
          A little time for yourself can make all the difference.
          Reserve your moment with LUMIÈRE.
        </p>
      </section>

      <section className="booking-container">
        <div className="booking-heading">
          <span className="section-label">RESERVATIONS</span>
          <h2>Make an appointment</h2>
          <p>
            Complete the details below to request your appointment.
          </p>
        </div>

        {loadingServices ? (
          <p>Loading available treatments...</p>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            {/* PERSONAL INFORMATION */}
            <div className="form-section">
              <h3>01. Personal Information</h3>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    maxLength={10}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* SERVICE SELECTION */}
            <div className="form-section">
              <h3>02. Choose Your Treatment</h3>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="category">Service Category *</label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a category</option>

                    {Object.keys(serviceOptions).map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Select Treatment *</label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    disabled={!formData.category}
                    required
                  >
                    <option value="">Select a treatment</option>

                    {(serviceOptions[formData.category] || []).map(
                      (service) => (
                        <option key={service.id} value={service.name}>
                          {service.name} — ₹
                          {Number(service.price).toLocaleString("en-IN")}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {selectedService && (
                <div className="selected-service-price">
                  <span>Selected Treatment Price</span>
                  <strong>
                    ₹{Number(selectedService.price).toLocaleString("en-IN")}
                  </strong>
                </div>
              )}
            </div>

            {/* APPOINTMENT SCHEDULE */}
            <div className="form-section">
              <h3>03. Appointment Schedule</h3>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date *</label>

                  <input
                    id="date"
                    type="date"
                    name="date"
                    min={minDate}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Preferred Time *</label>

                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    disabled={
                      !formData.date ||
                      !selectedService ||
                      loadingSlots
                    }
                    required
                  >
                    <option value="">
                      {!formData.date
                        ? "Select a date first"
                        : !selectedService
                        ? "Select a treatment first"
                        : loadingSlots
                        ? "Checking availability..."
                        : "Select Time"}
                    </option>

                    {timeSlots.map((time) => {
                      const unavailable = isSlotUnavailable(time);

                      return (
                        <option
                          key={time}
                          value={time}
                          disabled={unavailable}
                        >
                          {time}
                          {unavailable ? " — Unavailable" : ""}
                        </option>
                      );
                    })}
                  </select>

                  {formData.date &&
                    selectedService &&
                    !loadingSlots && (
                      <small>
                        {timeSlots.every((time) =>
                          isSlotUnavailable(time)
                        )
                          ? "No appointment times are available for this treatment on this date."
                          : "Unavailable times are disabled based on existing appointment durations."}
                      </small>
                    )}
                </div>
              </div>
            </div>

            {/* ADDITIONAL INFORMATION */}
            <div className="form-section">
              <h3>04. Additional Information</h3>

              <div className="form-group">
                <label htmlFor="message">
                  Special Requests (Optional)
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us if you have any special requests..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <p className="booking-error" role="alert">
                {errorMessage}
              </p>
            )}

            {/* SUBMIT */}
            <div className="booking-submit-area">
              <p>
                * Required fields. Please review your details
                before submitting.
              </p>

              <button
                type="submit"
                className="booking-submit"
                disabled={submitting || loadingSlots || loadingServices}
              >
                {submitting
                  ? "SAVING APPOINTMENT..."
                  : "REQUEST AN APPOINTMENT ↗"}
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

export default Booking;
