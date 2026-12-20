
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    name: "Skin & Facial",
    description: "Nourishing treatments designed to restore your natural glow.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85",
    price: "From ₹1,500",
  },
  {
  number: "02",
  name: "Hair Rituals",
  description: "Personalised care for beautiful, healthy and radiant hair.",
  image:
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85",
  price: "From ₹1,200",
},
  {
    number: "03",
    name: "Body & Spa",
    description: "Relaxing experiences created to restore body and mind.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=85",
    price: "From ₹2,000",
  },
];

const testimonials = [
  {
    name: "Ananya R.",
    text: "A beautiful experience from beginning to end. The atmosphere is so calming and the service was wonderful.",
    location: "Regular Client",
  },
  {
    name: "Meera S.",
    text: "The attention to detail is incredible. I absolutely loved my facial treatment and will definitely return.",
    location: "Happy Client",
  },
  {
    name: "Priya K.",
    text: "Such a peaceful place to unwind. The staff are professional, welcoming and truly talented.",
    location: "Regular Client",
  },
];

function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-image"></div>

        <div className="hero-content">
          <span className="eyebrow">
            A SANCTUARY FOR BEAUTY & WELLNESS
          </span>

          <h1>
            Beauty is an art.
            <br />
            <em>Make it yours.</em>
          </h1>

          <p>
            Discover a world of thoughtful beauty rituals,
            personalised treatments and moments made just for you.
          </p>

          <div className="hero-actions">
            <Link to="/booking" className="button button-dark">
              RESERVE YOUR MOMENT <span>↗</span>
            </Link>

            <Link to="/services" className="text-link">
              EXPLORE OUR SERVICES
            </Link>
          </div>

          <div className="hero-note">
            <span>✳</span> YOUR TIME. YOUR BEAUTY. YOUR MOMENT.
          </div>
        </div>

        <div className="hero-side-text">
          BEAUTY · BALANCE · WELLNESS
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro section-padding">
        <span className="eyebrow">WELCOME TO LUMIÈRE</span>

        <h2>
          A little time for yourself.
          <br />
          <em>A beautiful difference.</em>
        </h2>

        <p>
          At LUMIÈRE, beauty is more than a treatment.
          It is a feeling, an experience and a moment of
          self-care. Discover personalised services in a
          peaceful space designed around you.
        </p>

        <Link to="/about" className="underlined-link">
          DISCOVER OUR STORY ↗
        </Link>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE LUMIÈRE EXPERIENCE</span>
            <h2>Our signature <em>services</em></h2>
          </div>

          <Link to="/services" className="underlined-link">
            VIEW ALL SERVICES ↗
          </Link>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-image">
                <img src={service.image} alt={service.name} />
                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <div className="service-info">
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="service-price">
                    {service.price}
                  </span>
                </div>

                <Link
                  to="/booking"
                  className="service-arrow"
                  aria-label={`Book ${service.name}`}
                >
                  ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section">
        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=85"
            alt="Relaxing spa treatment"
          />
        </div>

        <div className="experience-content">
          <span className="eyebrow">MORE THAN A BEAUTY RITUAL</span>

          <h2>
            Where relaxation
            <br />
            meets <em>refinement.</em>
          </h2>

          <p>
            Step away from the everyday and into a space
            where every detail is thoughtfully considered.
            From the welcoming atmosphere to personalised
            treatments, your experience matters to us.
          </p>

          <Link to="/about" className="button button-outline">
            EXPLORE OUR WORLD ↗
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonial-section section-padding">
        <span className="eyebrow">KIND WORDS</span>

        <h2>
          The beauty of a
          <br />
          <em>beautiful experience.</em>
        </h2>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={index}>
              <div className="stars">★★★★★</div>

              <p>"{item.text}"</p>

              <div className="review-author">
                <strong>{item.name}</strong>
                <span>{item.location}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="booking-banner">
        <span className="eyebrow">YOUR MOMENT STARTS HERE</span>

        <h2>
          Make time for
          <br />
          <em>beautiful things.</em>
        </h2>

        <p>Because you deserve a little time that is entirely yours.</p>

        <Link to="/booking" className="button button-light">
          BOOK YOUR APPOINTMENT ↗
        </Link>
      </section>
    </main>
  );
}

export default Home;
