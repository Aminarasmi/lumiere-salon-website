import { Link } from "react-router-dom";
import { useState } from "react";


const galleryImages = [
  {
    id: 1,
    title: "The Art of Skincare",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000&q=85",
  },
  {
    id: 2,
    title: "A Moment of Calm",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000&q=85",
  },
  {
    id: 3,
    title: "Hair, Beautifully Done",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&q=85",
  },
  {
    id: 4,
    title: "Beauty in Every Detail",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1000&q=85",
  },
  {
    id: 5,
    title: "The Spa Experience",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1000&q=85",
  },
  {
    id: 6,
    title: "Nail Perfection",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1000&q=85",
  },
  {
    id: 7,
    title: "A Touch of Elegance",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&q=85",
  },
  {
    id: 8,
    title: "Relax and Rejuvenate",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1000&q=85",
  },
  {
    id: 9,
    title: "The Beauty of Hair",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1000&q=85",
  },
];

const categories = [
  "All",
  "Skincare",
  "Spa",
  "Hair",
  "Makeup",
  "Nails",
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="gallery-page">

      {/* GALLERY HERO */}

      <section className="gallery-hero">
        <span className="section-label">A GLIMPSE INTO LUMIÈRE</span>

        <h1>
          Moments of <em>beauty.</em>
        </h1>

        <p>
          Explore our world of beauty, wellness and
          thoughtfully curated experiences.
        </p>
      </section>

      {/* INTRODUCTION */}

      <section className="gallery-intro">
        <span className="section-label">THE ART OF SELF-CARE</span>

        <h2>Beauty in every detail.</h2>

        <p>
          Every treatment, every detail and every moment
          tells a story. Take a look at the LUMIÈRE experience.
        </p>
      </section>

      {/* CATEGORY FILTERS */}

      <section className="gallery-section">

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* IMAGE GRID */}

        <div className="gallery-grid">
          {filteredImages.map((item, index) => (
            <article
              className={`gallery-item gallery-item-${index % 3}`}
              key={item.id}
              onClick={() => setSelectedImage(item)}
            >
              <img src={item.image} alt={item.title} />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <span className="gallery-view">VIEW IMAGE ↗</span>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* IMAGE LIGHTBOX */}

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <div className="lightbox-caption">
            <span>{selectedImage.category}</span>
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}

      {/* GALLERY CTA */}

      <section className="gallery-cta">
        <span className="section-label">YOUR EXPERIENCE STARTS HERE</span>

        <h2>
          Come create your
          <br />
          own beautiful moment.
        </h2>

        <p>
          Discover treatments designed around you.
          We look forward to welcoming you.
        </p>

        <Link to="/booking" className="gallery-button">
              BOOK AN APPOINTMENT ↗
        </Link>
      </section>

    </main>
  );
}

export default Gallery;
