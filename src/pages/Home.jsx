
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    name: "Skin & Facial",
    category: "SKINCARE RITUALS",
    description:
      "Nourishing facial experiences designed to refresh, restore and reveal your natural glow.",
    image:
      "https://static.wixstatic.com/media/ae6e1c_af8e6f34baaa468cb8224a66794bfd57~mv2.png/v1/fill/w_1254%2Ch_1254%2Cal_c%2Cq_90%2Cenc_auto/ae6e1c_af8e6f34baaa468cb8224a66794bfd57~mv2.png",
    price: "From ₹600",
  },
  {
    number: "02",
    name: "Hair Rituals",
    category: "HAIR & STYLING",
    description:
      "Thoughtful hair treatments and styling tailored to your individual needs.",
   image:
    "/images/hair-rituals.jpg",
    price: "From ₹600",
  },
  {
    number: "03",
    name: "Body & Spa",
    category: "RELAXATION & WELLNESS",
    description:
      "Restorative spa experiences that invite you to slow down and reconnect.",
    image:
    "/images/body-spa.jpg",
    price: "From ₹1,200",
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
    <main className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-image" />

        <div className="home-hero-inner">
          <div className="home-hero-content">
            <span className="home-eyebrow">
              <span className="home-eyebrow-line" />
              A SANCTUARY FOR BEAUTY & WELLNESS
            </span>

            <h1>
              Beauty is an art.
              <br />
              <em>Make it yours.</em>
            </h1>

            <p>
              Discover thoughtful beauty rituals, personalised
              treatments and moments of calm, created entirely
              around you.
            </p>

            <div className="home-hero-actions">
              <Link to="/booking" className="home-button home-button-dark">
                RESERVE YOUR MOMENT
                <span>↗</span>
              </Link>

              <Link to="/services" className="home-text-link">
                EXPLORE OUR SERVICES
              </Link>
            </div>

            <div className="home-hero-caption">
              <span>01 — 03</span>
              <span>YOUR TIME. YOUR BEAUTY. YOUR MOMENT.</span>
            </div>
          </div>
        </div>

        <div className="home-hero-side">
          BEAUTY · BALANCE · WELLNESS
        </div>

        <a
          href="#home-intro"
          className="home-scroll-indicator"
          aria-label="Scroll down to discover more"
        >
          <span>SCROLL TO DISCOVER</span>
          <span className="home-scroll-arrow">↓</span>
        </a>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro" id="home-intro">
        <div className="home-intro-top">
          <span className="home-eyebrow">THE LUMIÈRE PHILOSOPHY</span>
          <span className="home-intro-symbol">✳</span>
        </div>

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

        <Link to="/about" className="home-underlined-link">
          DISCOVER OUR STORY <span>↗</span>
        </Link>

        <div className="home-intro-bottom">
          <span>BEAUTY WITH INTENTION</span>
          <span>CARE IN EVERY DETAIL</span>
          <span>TIME JUST FOR YOU</span>
        </div>
      </section>

      {/* SIGNATURE SERVICES */}
      <section className="home-services">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">THE ART OF SELF-CARE</span>
            <h2>
              Discover your
              <br />
              <em>signature ritual.</em>
            </h2>
          </div>

          <Link to="/services" className="home-underlined-link">
            EXPLORE ALL SERVICES <span>↗</span>
          </Link>
        </div>

        <div className="home-service-grid">
          {services.map((service, index) => (
            <article
              className={`home-service-card home-service-card-${index + 1}`}
              key={service.number}
            >
              <Link
                to="/services"
                className="home-service-image"
                aria-label={`Explore ${service.name}`}
              >
                <img
                  src={service.image}
                  alt={`${service.name} at LUMIÈRE`}
                  loading="lazy"
                />

                <span className="home-service-number">
                  {service.number}
                </span>

                <span className="home-service-image-arrow">↗</span>
              </Link>

              <div className="home-service-info">
                <span className="home-service-category">
                  {service.category}
                </span>

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <div className="home-service-bottom">
                  <span>{service.price}</span>

                  <Link to="/booking">
                    BOOK YOUR RITUAL <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="home-experience">
        <div className="home-experience-image">
          <img
            src="/images/home-interior.jpg"
            alt="Elegant luxury beauty salon interior"
            loading="lazy"
          />

          <span className="home-image-caption">
            A MOMENT TO PAUSE
          </span>
        </div>

        <div className="home-experience-content">
          <span className="home-eyebrow">
            MORE THAN A BEAUTY RITUAL
          </span>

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

          <div className="home-experience-detail">
            <span>01</span>
            <p>Thoughtful treatments</p>
          </div>

          <div className="home-experience-detail">
            <span>02</span>
            <p>Personalised attention</p>
          </div>

          <div className="home-experience-detail">
            <span>03</span>
            <p>Time to unwind</p>
          </div>

          <Link to="/about" className="home-button home-button-outline">
            DISCOVER OUR WORLD <span>↗</span>
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="home-testimonials">
        <div className="home-testimonial-heading">
          <span className="home-eyebrow">KIND WORDS</span>

          <h2>
            The beauty of a
            <br />
            <em>beautiful experience.</em>
          </h2>

          <p>
            The moments and experiences that make every visit special.
          </p>
        </div>

        <div className="home-testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="home-testimonial-card" key={item.name}>
              <div className="home-testimonial-top">
                <span className="home-testimonial-number">
                  0{index + 1}
                </span>
                <span className="home-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </div>

              <p className="home-testimonial-quote">
                “{item.text}”
              </p>

              <div className="home-review-author">
                <span className="home-review-initial">
                  {item.name.charAt(0)}
                </span>

                <div>
                  <strong>{item.name}</strong>
                  <span>{item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="home-booking-banner">
        <div className="home-booking-decoration">L</div>

        <div className="home-booking-content">
          <span className="home-eyebrow">
            YOUR MOMENT STARTS HERE
          </span>

          <h2>
            Make time for
            <br />
            <em>beautiful things.</em>
          </h2>

          <p>
            Because you deserve a little time that is entirely yours.
          </p>

          <Link to="/booking" className="home-button home-button-light">
            BOOK YOUR APPOINTMENT <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
