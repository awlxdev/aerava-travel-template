
import { ArrowUpRight, MapPin } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">
          <img
            src="/images/gallery/pulau-triton.jpg"
            alt="Keindahan gugusan Pulau Triton Kaimana"
          />

          <div className="about-image-label">
            <span>DISCOVER PAPUA</span>
            <strong>Beautiful Triton Bay</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">
            <MapPin size={15} />
            ABOUT AERAVA
          </span>

          <h2>
            Experience the
            <br />
            Beauty of <span>Kaimana.</span>
          </h2>

          <p>
            AERAVA Travel & Homestay hadir untuk mengajak
            Anda mengenal keindahan alam Kaimana, khususnya
            kawasan wisata Teluk Triton.
          </p>

          <p>
            Melalui perjalanan wisata dan pengalaman menginap,
            kami ingin menghadirkan kesempatan bagi pengunjung
            untuk menikmati pesona alam, suasana, serta
            keindahan destinasi wisata Kaimana.
          </p>

          <a href="#packages" className="about-link">
            Explore Our Experiences
            <ArrowUpRight size={18} />
          </a>

          <div className="about-location">
            <MapPin size={17} />
            <span>Kaimana, Papua Barat, Indonesia</span>
          </div>
        </div>

      </div>
    </section>
  );
}
