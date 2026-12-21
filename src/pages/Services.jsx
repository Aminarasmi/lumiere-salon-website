
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

const defaultCategories = [
  {
    number: "01",
    name: "Hair Rituals",
    description:
      "Discover personalised hair treatments designed to nourish, restore and enhance your natural beauty.",
    image:
      "/images/hair-rituals.jpg",
  },
  {
    number: "02",
    name: "Skin & Facial",
    description:
      "Give your skin the care it deserves with relaxing facials and rejuvenating skincare rituals.",
    image:
      "/images/skin-facial.jpg",
  },
  {
    number: "03",
    name: "Body & Spa",
    description:
      "Unwind from everyday stress with soothing body treatments created for complete relaxation.",
    image:
      "/images/body-spa.jpg",
  },
  {
    number: "04",
    name: "Nails & Care",
    description:
      "Enjoy elegant nail care and grooming treatments that leave you feeling polished and confident.",
    image:
      "/images/pedicure.jpg",
  },
  {
    number: "05",
    name: "Bridal & Makeup",
    description:
      "Celebrate your special moments with personalised makeup and bridal beauty services.",
    image:
      "/images//Bridal.jpg",
  },
];

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from("services")
        .select("id, name, category, description, price")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Error fetching services:", error.message);
        setError("Unable to load services. Please try again later.");
      } else {
        setServices(data || []);
      }

      setLoading(false);
    };

    fetchServices();
  }, []);

  const categories = defaultCategories.map((category) => ({
    ...category,
    treatments: services.filter(
      (service) => service.category === category.name
    ),
  }));

  return (
    <main className="services-page">

      <section className="services-hero">
        <span className="section-label">THE LUMIÈRE EXPERIENCE</span>
        <h1>Our Services</h1>
        <p>
          Thoughtfully curated beauty and wellness experiences,
          designed to help you look beautiful and feel renewed.
        </p>
      </section>

      <section className="services-intro">
        <span className="section-label">BEAUTY MEETS WELLNESS</span>
        <h2>A moment dedicated to you.</h2>
        <p>
          From refreshing skincare rituals to relaxing spa
          experiences, discover treatments created around your
          individual needs.
        </p>
      </section>

      {loading && (
        <p className="services-message">
          Loading our signature services...
        </p>
      )}

      {error && (
        <p className="services-message">
          {error}
        </p>
      )}

      {!loading && !error && services.length === 0 && (
        <p className="services-message">
          No services are currently available.
        </p>
      )}

      {!loading && !error && services.length > 0 && (
        <section className="services-grid">
          {categories
            .filter((category) => category.treatments.length > 0)
            .map((category) => (
              <article className="service-card" key={category.number}>

                <div className="service-image">
                  <img
                    src={category.image}
                    alt={`${category.name} services at LUMIÈRE`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="service-number">
                    {category.number}
                  </span>
                </div>

                <div className="service-content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>

                  <ul>
                    {category.treatments.map((treatment) => (
                      <li key={treatment.id}>
                        <span>{treatment.name}</span>
                        <span>
                          ₹{Number(treatment.price).toLocaleString("en-IN")}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/booking" className="service-link">
                    Book Now <span>↗</span>
                  </Link>
                </div>

              </article>
            ))}
        </section>
      )}

      <section className="services-cta">
        <span className="section-label">YOUR TIME, YOUR EXPERIENCE</span>
        <h2>Ready for a little self-care?</h2>
        <p>
          Let us help you find the perfect treatment for your
          beauty and wellness needs.
        </p>

        <Link to="/booking" className="services-button">
          Book an Appointment
        </Link>
      </section>

    </main>
  );
}

export default Services;
