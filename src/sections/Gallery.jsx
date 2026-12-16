
import { ArrowUpRight, Camera } from "lucide-react";

const galleryImages = [
  {
    image: "/images/gallery/pulau-triton.jpg",
    title: "Gugusan Pulau Triton",
    category: "DESTINATION",
    className: "gallery-large",
  },
  {
    image: "/images/gallery/tangga-triton.jpg",
    title: "Tangga-tangga Triton",
    category: "DESTINATION",
    className: "",
  },
  {
    image: "/images/gallery/snorkeling.jpg",
    title: "Snorkeling Experience",
    category: "ACTIVITY",
    className: "",
  },
  {
    image: "/images/gallery/speedboat.jpg",
    title: "Island Exploration",
    category: "ADVENTURE",
    className: "",
  },
  {
    image: "/images/gallery/homestay-view.jpg",
    title: "Homestay AERAVA",
    category: "ACCOMMODATION",
    className: "",
  },
  {
    image: "/images/gallery/sunset-triton.jpg",
    title: "Triton Bay Sunset",
    category: "EXPERIENCE",
    className: "gallery-wide",
  },
];

export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">

        <div className="gallery-heading">
          <div>
            <span className="section-label">
              DISCOVER THE MOMENTS
            </span>

            <h2>
              Moments in
              <span> Triton Bay.</span>
            </h2>
          </div>

          <p>
            Setiap sudut Triton Bay menyimpan keindahan dan
            pengalaman yang tak terlupakan.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <div
              className={`gallery-card ${item.className}`}
              key={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>

              {index === 0 && (
                <div className="gallery-feature-icon">
                  <Camera size={20} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="gallery-bottom">
          <span>EXPLORE THE BEAUTY OF KAIMANA</span>

          <a href="#booking">
            Explore with us
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
