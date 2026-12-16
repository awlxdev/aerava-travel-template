import { ArrowUpRight, MapPin, Moon } from "lucide-react";

function Homestay() {
  return (
    <section className="homestay-section" id="homestay">
      <div className="homestay-container">
        <div className="homestay-image">
          <img
            src="/images/homestay/homestay.jpg"
            alt="Homestay AERAVA Kaimana"
          />

          <div className="homestay-image-label">
            <MapPin size={16} />
            <span>Triton Bay, Kaimana</span>
          </div>
        </div>

        <div className="homestay-content">
          <span className="section-label">STAY WITH AERAVA</span>

          <h2>
            Experience the
            <span> Serenity of Triton Bay.</span>
          </h2>

          <p className="homestay-description">
            Nikmati pengalaman menginap bersama AERAVA dan rasakan
            suasana keindahan alam Triton Bay, Kaimana, Papua Barat.
          </p>

          <div className="homestay-price">
            <div>
              <span className="price-label">Harga Homestay</span>
              <h3>Rp2.500.000</h3>
              <span className="price-duration">
                <Moon size={15} /> Per malam
              </span>
            </div>
          </div>

          <a href="#booking" className="homestay-button">
            Pesan Homestay
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Homestay;
