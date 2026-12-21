
import { useState } from "react";
import "../styles/Contact.css";
import { supabase } from "../lib/supabase";

function Contact() {
  const initialFormData = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          },
        ]);

      if (error) {
        console.error("Contact submission error:", error);

        setErrorMessage(
          "Sorry, your message could not be sent. Please try again."
        );
        return;
      }

      setSubmitted(true);
      setFormData(initialFormData);

    } catch (error) {
      console.error("Contact submission error:", error);

      setErrorMessage(
        "Something went wrong. Please check your connection and try again."
      );

    } finally {
      setSubmitting(false);
    }
  };

  const handleAnotherMessage = () => {
    setSubmitted(false);
    setErrorMessage("");
  };

  return (
    <main className="contact-page">

      {/* CONTACT HERO */}
      <section className="contact-hero">
        <span className="contact-eyebrow">
          WE WOULD LOVE TO HEAR FROM YOU
        </span>

        <h1>Let's Connect</h1>

        <p>
          Whether you have a question or need help choosing a treatment,
          we're here to make your LUMIÈRE experience special.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-content">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <span className="contact-eyebrow">
            GET IN TOUCH
          </span>

          <h2>We're here for you.</h2>

          <p>
            Reach out to us for appointments, service enquiries,
            or any assistance. We'd be delighted to help.
          </p>

          {/* ADDRESS */}
          <div className="contact-detail">
            <h3>Visit Us</h3>

            <p>2nd Floor, Lumière Plaza, Main Road,</p>
            <p>Payyanur, Kannur, Kerala – 670307</p>
          </div>

          {/* PHONE */}
          <div className="contact-detail">
            <h3>Call Us</h3>

            <p>
              <a href="tel:+919876543210">
                +91 98765 43210
              </a>
            </p>
          </div>

          {/* EMAIL */}
          <div className="contact-detail">
            <h3>Email Us</h3>

            <p>
              <a href="mailto:hello@lumieresalon.example">
                hello@lumieresalon.example
              </a>
            </p>
          </div>

          {/* OPENING HOURS */}
          <div className="contact-detail">
            <h3>Opening Hours</h3>

            <p>Monday – Saturday: 10:00 AM – 8:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">
          <span className="contact-eyebrow">
            SEND AN ENQUIRY
          </span>

          <h2>How can we help?</h2>

          {submitted ? (

            <div className="contact-success" role="status">
              <span className="contact-success-icon">
                ✓
              </span>

              <h3>Thank you for reaching out!</h3>

              <p>
                Your message has been submitted successfully.
                Our team will get back to you soon.
              </p>

              <button
                type="button"
                onClick={handleAnotherMessage}
              >
                Send Another Message
              </button>
            </div>

          ) : (

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}
              <label htmlFor="contact-name">
                Full Name

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </label>

              {/* EMAIL */}
              <label htmlFor="contact-email">
                Email Address

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </label>

              {/* PHONE */}
              <label htmlFor="contact-phone">
                Phone Number

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  maxLength={20}
                  autoComplete="tel"
                />
              </label>

              {/* SUBJECT */}
              <label htmlFor="contact-subject">
                Subject

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  maxLength={150}
                  required
                />
              </label>

              {/* MESSAGE */}
              <label htmlFor="contact-message">
                Your Message

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  maxLength={2000}
                  required
                />
              </label>

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <p
                  className="contact-error"
                  role="alert"
                >
                  {errorMessage}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>

            </form>

          )}
        </div>

      </section>
    </main>
  );
}

export default Contact;
