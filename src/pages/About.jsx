
import { Link } from "react-router-dom";

function About() {
  const values = [
    {
      number: "01",
      title: "Personalised Care",
      description:
        "Every individual is unique. We believe in treatments and experiences that are thoughtfully tailored to your needs."
    },
    {
      number: "02",
      title: "Beauty with Purpose",
      description:
        "We focus on thoughtful beauty rituals, quality products and professional techniques."
    },
    {
      number: "03",
      title: "A Moment of Calm",
      description:
        "Our space is designed to help you slow down, relax and enjoy a moment dedicated entirely to yourself."
    }
  ];

  return (
    <main className="about-page">

      {/* ABOUT HERO */}

      <section className="about-hero">
        <div className="about-hero-image"></div>

        <div className="about-hero-content">
          <span className="eyebrow">
            GET TO KNOW US
          </span>

          <h1>
            Beauty begins
            <br />
            with <em>self-care.</em>
          </h1>

          <p>
            Discover the philosophy, passion and
            thoughtful experiences behind LUMIÈRE.
          </p>
        </div>
      </section>

      {/* OUR STORY */}

      <section className="about-story section-padding">

        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1000&q=85"
            alt="Elegant beauty salon interior"
          />

          <div className="image-caption">
            <span>THE LUMIÈRE EXPERIENCE</span>
          </div>
        </div>

        <div className="about-story-content">
          <span className="eyebrow">OUR STORY</span>

          <h2>
            A space created
            <br />
            for <em>you.</em>
          </h2>

          <p>
            At LUMIÈRE, we believe that beauty is
            more than what meets the eye. It is
            about confidence, well-being and the
            little moments that make you feel good.
          </p>

          <p>
            We bring together thoughtful beauty
            treatments, relaxing spa experiences
            and personalised care in a welcoming
            environment.
          </p>

          <p>
            Whether you are visiting for a refreshing
            facial, a hair treatment or a moment of
            relaxation, our aim is to make every
            visit feel special.
          </p>

          <Link to="/services" className="underlined-link">
            EXPLORE OUR TREATMENTS ↗
          </Link>
        </div>

      </section>

      {/* PHILOSOPHY */}

      <section className="about-philosophy">
        <span className="eyebrow">OUR PHILOSOPHY</span>

        <h2>
          Beauty is personal.
          <br />
          <em>So is our approach.</em>
        </h2>

        <p>
          We believe in celebrating individuality,
          encouraging self-care and creating
          experiences that leave you feeling refreshed,
          confident and cared for.
        </p>
      </section>

      {/* OUR VALUES */}

      <section className="about-values section-padding">

        <div className="about-values-heading">
          <span className="eyebrow">WHAT WE BELIEVE IN</span>

          <h2>
            The values behind
            <br />
            <em>every experience.</em>
          </h2>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span className="value-number">
                {value.number}
              </span>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

              <span className="value-decoration">✳</span>
            </article>
          ))}
        </div>

      </section>

      {/* SALON EXPERIENCE */}

      <section className="about-experience">

        <div className="about-experience-image">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=85"
            alt="Peaceful spa treatment environment"
          />
        </div>

        <div className="about-experience-content">
          <span className="eyebrow">A PLACE TO UNWIND</span>

          <h2>
            Step in.
            <br />
            Slow down.
            <br />
            <em>Feel beautiful.</em>
          </h2>

          <p>
            From the atmosphere to the smallest
            details, every part of the LUMIÈRE
            experience is designed around comfort,
            care and relaxation.
          </p>

          <Link to="/booking" className="button button-dark">
            BOOK YOUR EXPERIENCE ↗
          </Link>
        </div>

      </section>

      {/* FINAL CTA */}

      <section className="about-cta">
        <span className="eyebrow">WE LOOK FORWARD TO WELCOMING YOU</span>

        <h2>
          Your moment of
          <br />
          <em>beauty awaits.</em>
        </h2>

        <Link to="/booking" className="button button-dark">
          MAKE AN APPOINTMENT ↗
        </Link>
      </section>

    </main>
  );
}

export default About;
