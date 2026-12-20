
import { useState } from "react";
import "../styles/Contact.css";
import { supabase } from "../lib/supabase";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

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
    console.error("Contact submission error:", JSON.stringify(error, null, 2) );
    alert("Sorry, your message could not be sent. Please try again.");
    return;
  }

  setSubmitted(true);

  setFormData({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
};

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Let's Connect</h1>
        <p>
          Whether you have a question or need help choosing a treatment,
          we're here to make your LUMIÈRE experience special.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h2>We're here for you.</h2>
          <p>
            Reach out to us for appointments, service enquiries,
            or any assistance.
          </p>

          <div className="contact-detail">
            <h3>Visit Us</h3>
            <p>Salon address to be added</p>
          </div>

          <div className="contact-detail">
            <h3>Call Us</h3>
            <p>Contact number to be added</p>
          </div>

          <div className="contact-detail">
            <h3>Email Us</h3>
            <p>Email address to be added</p>
          </div>

          <div className="contact-detail">
            <h3>Opening Hours</h3>
            <p>Monday – Saturday: 10:00 AM – 8:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <span className="contact-eyebrow">SEND AN ENQUIRY</span>
          <h2>How can we help?</h2>

          {submitted ? (
            <div className="contact-success">
              <h3>Thank you for reaching out!</h3>
              <p>Your message has been submitted successfully.</p>
              <button onClick={() => setSubmitted(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </label>

              <label>
                Subject
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                />
              </label>

              <label>
                Your Message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                />
              </label>

              <button type="submit">Send Message</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default Contact;
